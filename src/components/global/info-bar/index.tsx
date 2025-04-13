import VideoRecorderIcon from "@/components/icons/video-recorder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser, UserButton } from "@clerk/nextjs";
import { Search, UploadIcon } from "lucide-react";
import React, { useState, useRef } from "react";
import { useSocket } from "@/lib/socket";
import { toast } from "sonner";
import axios from "axios";

interface ElectronAPI {
  openRecorder: () => Promise<{ success: boolean; message?: string }>;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

type Props = {
  activeWorkspaceId: string;
};

const InfoBar = ({ activeWorkspaceId }: Props) => {
  const { user } = useUser();
  const { socket, isConnected } = useSocket();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRecordClick = async () => {
    if (window.electronAPI) {
      try {
        const result = await window.electronAPI.openRecorder();
        if (!result.success) {
          toast.error("Could not open recorder.", {
            description:
              result.message || "Please ensure the recorder is available.",
          });
        }
        console.log("Open recorder requested");
      } catch (error) {
        console.error("Error calling openRecorder:", error);
        toast.error("Failed to communicate with recorder.");
      }
    } else {
      console.warn("Electron API not available for recording.");
      toast.info("Recording feature requires the desktop app.", {
        description: "Please install and run the Actlify desktop application.",
      });
    }
  };

  const handleUploadButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!user?.id) {
      toast.error("You must be logged in to upload.");
      return;
    }

    if (!activeWorkspaceId) {
      toast.error("Cannot upload: No active workspace selected.");
      console.error("Upload attempt failed: activeWorkspaceId is missing.");
      return;
    }

    const files = event.target.files;
    if (!files || files.length === 0) {
      return;
    }

    const uploadUrl = `${
      process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001"
    }/upload/${user.id}`;
    console.log(
      `Uploading ${files.length} file(s) to ${uploadUrl} for workspace ${activeWorkspaceId}`
    );

    setIsUploading(true);
    const uploadPromises = Array.from(files).map((file) => {
      const formData = new FormData();
      formData.append("videos", file);
      formData.append("workspaceId", activeWorkspaceId);

      const toastId = toast.loading(`Uploading ${file.name}...`);

      return axios
        .post(uploadUrl, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          console.log(`Upload success for ${file.name}:`, response.data);
          toast.success(`${file.name} received.`, {
            id: toastId,
            description: "Processing started...",
          });
          return { success: true, file: file.name };
        })
        .catch((error) => {
          console.error(
            `Upload failed for ${file.name}:`,
            error.response?.data || error.message
          );
          const errorMessage =
            error.response?.data?.message ||
            error.message ||
            "Unknown upload error";
          toast.error(`Upload failed for ${file.name}`, {
            id: toastId,
            description: errorMessage,
          });
          return { success: false, file: file.name, error: errorMessage };
        });
    });

    try {
      await Promise.all(uploadPromises);
      console.log("All file uploads attempted.");
    } catch (error) {
      console.error("Error during Promise.all for uploads:", error);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <header className="pl-20 md:pl-[265px] fixed p-4 w-full flex items-center justify-between gap-4 bg-background z-10 border-b">
      <div className="flex gap-4 justify-center items-center border rounded-full px-4 w-full max-w-lg">
        <Search size={20} className="text-muted-foreground" />
        <Input
          className="bg-transparent border-none !placeholder-muted-foreground h-9"
          placeholder="Search..."
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          type="file"
          multiple
          accept="video/webm,video/mp4,video/quicktime,video/x-matroska,video/avi,video/mpeg,video/ogg,video/x-ms-wmv"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          onClick={handleUploadButtonClick}
          disabled={isUploading}
        >
          <UploadIcon size={16} />
          <span className="hidden sm:inline">
            {isUploading ? "Uploading..." : "Upload"}
          </span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          onClick={handleRecordClick}
        >
          <VideoRecorderIcon />
          <span className="hidden sm:inline">Record</span>
        </Button>
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
};

export default InfoBar;
