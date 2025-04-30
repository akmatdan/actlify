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

// --- NEW: Data type for no-audio skip event ---
interface TranscriptionSkippedNoAudioData extends VideoDataBase {
  message: string;
}
// --- END NEW Data Type ---

// --- State Types ---
interface VideoStatus {
  status:
    | "uploading"
    | "processing"
    | "transcribing"
    | "complete"
    | "failed"
    | "no_audio_skipped"; // <-- Add new status
  progressPercent: number; // S3 Upload progress
  errorMessage?: string;
  statusMessage?: string; // <-- Add field for custom messages like no audio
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
      setVideoStates((prev) => {
        const newState = {
          ...prev,
          [key]: { ...prev[key], ...update },
        };
        return newState;
      });

      // Immediately invalidate queries when status changes
      if (update.status) {
        queryClient.invalidateQueries({ queryKey: ["user-videos"] });
        queryClient.invalidateQueries({ queryKey: ["folder-videos"] });
        queryClient.invalidateQueries({ queryKey: ["project-videos"] });
        queryClient.invalidateQueries({ queryKey: ["preview-video", key] });
      }
    },
    [queryClient]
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
      // console.log("🟢 Socket connected");
      setIsConnected(true);
    });

    socketInstance.on("disconnect", () => {
      console.log("🔴 Socket disconnected");
      setIsConnected(false);
    });

    // Video record created (Processing starts)
    socketInstance.on("video-created", (data: VideoCreatedData) => {
      console.log("🟢 Video created:", data);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, {
          status: "processing",
          progressPercent: 0,
          errorMessage: undefined,
        });
      }
    });

    // S3 upload progress
    socketInstance.on("upload-progress", (data: UploadProgressData) => {
      const key = data.videoId || data.filename;
      if (key && data.progress?.loaded && data.progress?.total) {
        const percent = Math.round(
          (data.progress.loaded * 100) / data.progress.total
        );
        updateVideoState(key, {
          status: "uploading",
          progressPercent: percent,
        });
      }
    });

    // S3 upload success (still processing/transcribing)
    socketInstance.on("upload-success", (data: VideoDataBase) => {
      console.log("🟢 Upload success:", data.filename);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, {
          status: "processing",
          progressPercent: 100,
        });
      }
    });

    // Transcription started (AWS Transcribe)
    socketInstance.on("video-transcribing", (data: VideoTranscribingData) => {
      console.log("🔵 Video transcribing:", data.filename, data.jobName);
      const key = data.videoId || data.filename;
      if (key) {
        updateVideoState(key, {
          status: "transcribing",
          progressPercent: 100,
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
          updateVideoState(key, {
            status: "complete",
            progressPercent: 100,
            errorMessage: undefined,
          });
        } else if (data.status) {
          updateVideoState(key, {
            status: data.status,
            errorMessage: undefined,
          });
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
            status: "complete", // Still mark as complete, but maybe add message?
            progressPercent: 100,
            statusMessage: data.message, // Store the reason
            errorMessage: undefined,
          });
          // Invalidate preview video when skipped (means it's complete for user)
          queryClient.invalidateQueries({ queryKey: ["preview-video", key] });
        }
      }
    );

    // --- NEW: Listener for Transcription Skipped (No Audio) ---
    socketInstance.on(
      "transcription-skipped-no-audio",
      (data: TranscriptionSkippedNoAudioData) => {
        console.log(
          "🟡 Transcription skipped (No Audio):",
          data.filename,
          data.message
        );
        const key = data.videoId || data.filename;
        if (key) {
          updateVideoState(key, {
            status: "no_audio_skipped", // Use the new specific status
            progressPercent: 100, // Upload finished
            statusMessage: data.message, // Store the reason
            errorMessage: undefined, // Not technically an error
          });
          // Invalidate preview video as well, as it's now in its final (skipped) state
          queryClient.invalidateQueries({ queryKey: ["preview-video", key] });
        }
      }
    );
    // --- END NEW Listener ---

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

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [queryClient, updateVideoState]);

  return (
    <SocketContext.Provider value={{ socket, isConnected, videoStates }}>
      {children}
    </SocketContext.Provider>
  );
}
