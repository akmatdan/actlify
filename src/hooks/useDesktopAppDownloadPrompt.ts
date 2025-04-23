"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";

type OS = "macOS" | "Windows" | "Linux" | "Unknown";

const getOS = (): OS => {
  // navigator is only available in client components
  if (typeof navigator === "undefined") return "Unknown";

  const platform = navigator.platform?.toLowerCase();
  const userAgent = navigator.userAgent?.toLowerCase();
  // Use optional chaining for userAgentData as it's experimental
  const userAgentData = (navigator as any).userAgentData;

  if (userAgentData?.platform) {
    const uaPlatform = userAgentData.platform.toLowerCase();
    if (uaPlatform.includes("mac")) return "macOS";
    if (uaPlatform.includes("win")) return "Windows";
    if (uaPlatform.includes("linux")) return "Linux";
  }

  if (platform?.includes("mac") || userAgent?.includes("mac os"))
    return "macOS";
  if (platform?.includes("win") || userAgent?.includes("windows"))
    return "Windows";
  if (platform?.includes("linux") || userAgent?.includes("linux"))
    return "Linux";

  return "Unknown";
};

export const useDesktopAppDownloadPrompt = () => {
  const [isDownloadDialogVisible, setIsDownloadDialogVisible] = useState(false);
  const [detectedOS, setDetectedOS] = useState<OS>("Unknown");

  const showDownloadPrompt = useCallback(() => {
    const os = getOS();
    setDetectedOS(os);
    if (os === "Unknown") {
      toast.error("Could not determine your operating system.");
    }
    setIsDownloadDialogVisible(true);
  }, []);

  const hideDownloadPrompt = useCallback(() => {
    setIsDownloadDialogVisible(false);
  }, []);

  const downloadApp = useCallback(() => {
    const os = detectedOS; // Use the state which was set when dialog opened
    let downloadUrl: string | undefined = "";

    const macUrl = process.env.NEXT_PUBLIC_MAC_DMG_DOWNLOAD_URL;
    const winUrl = process.env.NEXT_PUBLIC_WINDOWS_EXE_DOWNLOAD_URL;
    const linuxUrl = process.env.NEXT_PUBLIC_LINUX_APPIMAGE_DOWNLOAD_URL;

    switch (os) {
      case "macOS":
        downloadUrl = macUrl;
        break;
      case "Windows":
        downloadUrl = winUrl;
        break;
      case "Linux":
        downloadUrl = linuxUrl;
        break;
      default:
        toast.error("Cannot download: Unknown operating system.");
        return;
    }

    if (!downloadUrl) {
      toast.error(`Download URL for ${os} is not configured.`);
      console.error(`Download URL missing for ${os} in environment variables.`);
      return;
    }

    console.log(`Attempting to download ${os} app from: ${downloadUrl}`);
    try {
      const link = document.createElement("a");
      link.href = downloadUrl;
      // Optional: suggest a filename - might not work reliably across browsers
      // link.download = `Actlify-Desktop-${os}.${os === 'macOS' ? 'dmg' : os === 'Windows' ? 'exe' : 'AppImage'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      hideDownloadPrompt(); // Close dialog after initiating download
    } catch (error) {
      console.error("Failed to trigger download:", error);
      toast.error("Failed to initiate download.");
    }
  }, [detectedOS, hideDownloadPrompt]);

  return {
    isDownloadDialogVisible,
    showDownloadPrompt,
    hideDownloadPrompt,
    downloadApp,
    detectedOS,
  };
};
