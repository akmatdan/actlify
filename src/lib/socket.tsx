"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { io, Socket } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

// --- Event Data Types ---
interface VideoDataBase {
  videoId: string;
  filename?: string; // Include filename for correlation
}
interface VideoCreatedData extends VideoDataBase {
  title: string;
  summary: string;
  status: "processing" | "complete";
}
interface VideoUpdatedData extends VideoDataBase {
  title?: string;
  summary?: string;
  transcript?: string;
  processing?: boolean;
  status?: "processing" | "complete" | "transcribing" | "failed"; // Add more statuses
}
interface UploadProgressData extends VideoDataBase {
  progress: { loaded: number; total: number; part: number; key: string };
}
interface TranscriptionSkippedData extends VideoDataBase {
  message: string;
}
interface VideoTranscribingData extends VideoDataBase {
  message: string;
  jobName: string;
  status: string; // e.g., 'IN_PROGRESS'
}
interface ErrorData extends VideoDataBase {
  message: string;
}

// --- State Types ---
interface VideoStatus {
  status: "uploading" | "processing" | "transcribing" | "complete" | "failed";
  progressPercent: number; // S3 Upload progress
  errorMessage?: string;
}
interface VideosState {
  [key: string]: VideoStatus; // Keyed by videoId or filename
}

// --- Context Type ---
interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  videoStates: VideosState;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
  videoStates: {},
});

export const useSocket = () => useContext(SocketContext);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [videoStates, setVideoStates] = useState<VideosState>({});
  const queryClient = useQueryClient();

  // Helper to update state for a specific video
  const updateVideoState = useCallback(
    (key: string, update: Partial<VideoStatus>) => {
      setVideoStates((prev) => ({
        ...prev,
        [key]: { ...prev[key], ...update },
      }));
    },
    []
  );

  useEffect(() => {
    const socketInstance = io(
      process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001",
      {
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      }
    );

    socketInstance.on("connect", () => {
      console.log("🟢 Socket connected");
      setIsConnected(true);
    });

    socketInstance.on("disconnect", () => {
      console.log("🔴 Socket disconnected");
      setIsConnected(false);
      // Optionally clear transient states on disconnect?
      // setVideoStates({});
    });

    // --- Event Listeners ---

    // Video record created (Processing starts)
    socketInstance.on("video-created", (data: VideoCreatedData) => {
      console.log("🟢 Video created:", data);
      // Use videoId as key if available, fallback to filename
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, {
          status: "processing",
          progressPercent: 0, // Reset progress
          errorMessage: undefined,
        });
      }
      queryClient.invalidateQueries({ queryKey: ["user-videos"] });
      queryClient.invalidateQueries({ queryKey: ["folder-videos"] });
    });

    // S3 upload progress
    socketInstance.on("upload-progress", (data: UploadProgressData) => {
      // console.log("⚪ Upload progress:", data.filename, data.progress); // Can be noisy
      const key = data.videoId || data.filename;
      if (key && data.progress?.loaded && data.progress?.total) {
        const percent = Math.round(
          (data.progress.loaded * 100) / data.progress.total
        );
        updateVideoState(key, {
          // Keep status as processing (or set to uploading initially?)
          progressPercent: percent,
        });
      }
    });

    // S3 upload success (still processing/transcribing)
    socketInstance.on("upload-success", (data: VideoDataBase) => {
      console.log("🟢 Upload success:", data.filename);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, { progressPercent: 100 }); // Mark S3 upload done
        // Status should remain 'processing' or change to 'transcribing' soon
      }
      // Maybe don't invalidate here, wait for transcribing or updated event?
    });

    // Transcription started (AWS Transcribe)
    socketInstance.on("video-transcribing", (data: VideoTranscribingData) => {
      console.log("🔵 Video transcribing:", data.filename, data.jobName);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, {
          status: "transcribing",
          progressPercent: 100, // S3 done
          errorMessage: undefined,
        });
      }
    });

    // Video updated (Transcription done OR Non-PRO complete)
    socketInstance.on("video-updated", (data: VideoUpdatedData) => {
      console.log(
        "🟢 Video updated:",
        data.filename,
        `Processing: ${data.processing}`
      );
      const key = data.videoId || data.filename;
      if (key) {
        if (data.processing === false) {
          // Processing definitively complete
          updateVideoState(key, {
            status: "complete",
            progressPercent: 100,
            errorMessage: undefined,
          });
        } else {
          // Still processing, but maybe title/summary updated (less likely now)
          updateVideoState(key, {
            status: "processing", // Or transcribing if we know?
            errorMessage: undefined,
          });
        }
        queryClient.invalidateQueries({ queryKey: ["user-videos"] });
        queryClient.invalidateQueries({ queryKey: ["folder-videos"] });
        // Invalidate the specific preview video query when it's complete
        if (data.processing === false) {
          queryClient.invalidateQueries({ queryKey: ["preview-video", key] });
        }
      }
    });

    // Transcription skipped (Non-PRO or too large before AWS logic)
    socketInstance.on(
      "transcription-skipped",
      (data: TranscriptionSkippedData) => {
        console.log("🟡 Transcription skipped:", data.filename, data.message);
        const key = data.videoId || data.filename;
        // If skipped, it means processing should be complete for this video now
        if (key) {
          updateVideoState(key, {
            status: "complete",
            progressPercent: 100,
            errorMessage: undefined,
          });
          // Invalidate preview video when skipped (means it's complete for user)
          queryClient.invalidateQueries({ queryKey: ["preview-video", key] });
        }
      }
    );

    // General Processing/Upload Errors
    socketInstance.on("upload-error", (data: ErrorData) => {
      console.error("🔴 Upload Error:", data.filename, data.message);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, { status: "failed", errorMessage: data.message });
      }
    });

    socketInstance.on("transcription-error", (data: ErrorData) => {
      console.error("🔴 Transcription Error:", data.filename, data.message);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, { status: "failed", errorMessage: data.message });
      }
    });

    socketInstance.on("processing-error", (data: ErrorData) => {
      console.error("🔴 Processing Error:", data.filename, data.message);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, { status: "failed", errorMessage: data.message });
      }
    });

    // --- End Event Listeners ---

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
    // Ensure updateVideoState is stable
  }, [queryClient, updateVideoState]);

  return (
    <SocketContext.Provider value={{ socket, isConnected, videoStates }}>
      {children}
    </SocketContext.Provider>
  );
}
