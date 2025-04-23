"use client";

import React from "react";
import { Download } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type DesktopAppDownloadDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  os: "macOS" | "Windows" | "Linux" | "Unknown";
};

export const DesktopAppDownloadDialog: React.FC<
  DesktopAppDownloadDialogProps
> = ({ isOpen, onClose, onConfirm, os }) => {
  // Determine the display text for the OS
  const osText = os === "Unknown" ? "your OS" : os;
  const canDownload = os !== "Unknown";

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Desktop App Required</AlertDialogTitle>
          <AlertDialogDescription>
            Screen recording requires the Actlify Desktop application.
            {canDownload
              ? ` Please download and install it for ${osText} to use this feature.`
              : " We couldn't determine your OS, but you can find downloads on our website."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          {/* Only show download button if OS is known */}
          {canDownload && (
            <AlertDialogAction onClick={onConfirm}>
              <Download className="mr-2 h-4 w-4" /> Download for {osText}
            </AlertDialogAction>
          )}
          {/* Optional: Add a link to a general downloads page if OS is unknown */}
          {!canDownload && (
            <AlertDialogAction asChild>
              {/* Replace with your actual downloads page link */}
              <a href="/downloads" target="_blank" rel="noopener noreferrer">
                Visit Downloads Page
              </a>
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
