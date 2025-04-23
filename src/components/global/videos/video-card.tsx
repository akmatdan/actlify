"use client";
import React, { useRef, useEffect, useState } from "react";
import CardMenu from "./video-card-menu";
import CopyLink from "./copy-link";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dot, Share2, User, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSocket } from "@/lib/socket";
import { Progress } from "@/components/ui/progress";

type Props = {
  User: {
    firstname: string | null;
    lastname: string | null;
    image: string | null;
  } | null;
  id: string;
  Folder: {
    id: string;
    name: string;
  } | null;
  createdAt: Date;
  title: string | null;
  source: string;
  posterUrl?: string | null;
  processing: boolean;
  workspaceId: string;
  projectId: string;
};

const VideoCard = (props: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { videoStates } = useSocket();
  const [isLoaded, setIsLoaded] = useState(false);

  const daysAgo = Math.floor(
    (new Date().getTime() - props.createdAt.getTime()) / (24 * 60 * 60 * 1000)
  );

  const liveState = videoStates[props.id];
  const currentStatus =
    liveState?.status ?? (props.processing ? "processing" : "complete");
  const progressPercent =
    liveState?.progressPercent ?? (currentStatus === "complete" ? 100 : 0);
  const errorMessage = liveState?.errorMessage;
  const isBusy =
    currentStatus !== "complete" &&
    currentStatus !== "failed" &&
    props.processing;
  const hasFailed = currentStatus === "failed";

  useEffect(() => {
    if (!isBusy && !hasFailed && videoRef.current && !isLoaded) {
      videoRef.current.load();
      setIsLoaded(true);
    }
  }, [isBusy, hasFailed, isLoaded]);

  // Reset loaded state when video status changes
  useEffect(() => {
    if (currentStatus === "complete" && !isLoaded) {
      setIsLoaded(false);
    }
  }, [currentStatus]);

  const getStatusText = () => {
    if (!props.processing && currentStatus === "complete") return "Ready";
    switch (currentStatus) {
      case "uploading":
        return `Uploading... ${Math.round(progressPercent)}%`;
      case "processing":
        return `Processing... ${Math.round(progressPercent)}%`;
      case "transcribing":
        return "Analyzing...";
      case "failed":
        return errorMessage || "Failed";
      case "complete":
        return "Ready";
      default:
        return "Initializing...";
    }
  };

  return (
    <div
      className={cn(
        "group overflow-hidden cursor-pointer bg-[#171717] relative border-[1px] border-[#252525] flex flex-col rounded-lg",
        isBusy && " pointer-events-none"
      )}
    >
      <div className="absolute top-3 right-3 gap-x-3 hidden group-hover:flex">
        <CardMenu
          currentFolderName={props.Folder?.name}
          videoId={props.id}
          currentWorkspace={props.workspaceId}
          currentFolder={props.Folder?.id}
        />
        <CopyLink
          className="p-[5px] h-5 bg-hover:bg-transparent bg-[#252525]"
          videoId={props.id}
        />
      </div>
      <Link
        href={`/dashboard/${props.workspaceId}/projects/${props.projectId}/video/${props.id}`}
        className={cn("flex flex-col justify-between h-full")}
        aria-disabled={isBusy}
        tabIndex={isBusy ? -1 : undefined}
      >
        <div className="relative aspect-video bg-black/50 ">
          {props.posterUrl ? (
            <img
              src={props.posterUrl}
              alt={props.title || "Video thumbnail"}
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              controls={false}
              preload="metadata"
              className={cn("w-full h-full object-cover")}
            >
              <source
                src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${props.source}#t=1`}
              />
            </video>
          )}
        </div>
        <div className="px-5 py-3 flex flex-col gap-y-2">
          <h2 className="text-sm font-semibold text-[#BDBDBD] truncate">
            {props.title || "Untitled Video"}
          </h2>
          <div className="flex gap-x-2 items-center mt-2">
            <Avatar className=" w-8 h-8">
              <AvatarImage src={props.User?.image as string} />
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="capitalize text-xs text-[#BDBDBD]">
                {props.User?.firstname} {props.User?.lastname}
              </p>
              <p className="text-[#6d6b6b] text-xs flex items-center ">
                <Dot /> {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <span className="flex gap-x-1 items-center">
              <Share2 fill="#9D9D9D" className="text-[#9D9D9D]" size={12} />
              <p className="text-xs text-[#9D9D9D] capitalize">
                {props.User?.firstname}'s Workspace
              </p>
            </span>
          </div>
        </div>
      </Link>

      {isBusy && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center backdrop-blur-sm bg-black/75 rounded-lg border border-neutral-700 shadow-lg p-4 text-center">
          <Loader2 className="h-6 w-6 text-white animate-spin mb-2" />
          <p className="text-white text-sm font-medium mb-1">
            {getStatusText()}
          </p>
          {(currentStatus === "uploading" ||
            (currentStatus === "processing" &&
              progressPercent > 0 &&
              progressPercent < 100)) && (
            <Progress value={progressPercent} className="h-1 w-3/4 mt-1" />
          )}
        </div>
      )}
    </div>
  );
};

export default VideoCard;
