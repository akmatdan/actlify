"use client";

import VideoRecorderIcon from "@/components/icons/video-recorder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser, UserButton } from "@clerk/nextjs";
import { Search, UploadIcon, Settings, Download } from "lucide-react";
import React, { useState, useRef } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useDesktopAppDownloadPrompt } from "@/hooks/useDesktopAppDownloadPrompt";
import { DesktopAppDownloadDialog } from "@/components/dialogs/DesktopAppDownloadDialog";

type Props = {
  activeWorkspaceId: string;
};

const InfoBar = ({ activeWorkspaceId }: Props) => {
  const { user } = useUser();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    isDownloadDialogVisible,
    showDownloadPrompt,
    hideDownloadPrompt,
    downloadApp,
    detectedOS,
  } = useDesktopAppDownloadPrompt();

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
          headers: {},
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
    <>
      <header className="w-full flex items-center justify-between gap-4 bg-background z-10 border-b p-4">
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
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              className={`flex items-center gap-2 rounded-r-none border-r-0`}
              onClick={showDownloadPrompt}
              disabled={isUploading}
              title={"Record Screen (Requires Desktop App)"}
            >
              <VideoRecorderIcon />
              <span className="hidden sm:inline">Record</span>
            </Button>
            {/* <Button
              variant="outline"
              size="sm"
              className="rounded-l-none px-2 border-l-0"
              disabled={true}
              title="Recording Settings (Desktop App Only)"
              aria-hidden="true"
              style={{ cursor: "not-allowed" }}
            >
              <Settings className="h-4 w-4" />
            </Button> */}
          </div>
          <UserButton afterSignOutUrl="/" />
        </div>
      </header>

      <DesktopAppDownloadDialog
        isOpen={isDownloadDialogVisible}
        onClose={hideDownloadPrompt}
        onConfirm={downloadApp}
        os={detectedOS}
      />
    </>
  );
};

export default InfoBar;
