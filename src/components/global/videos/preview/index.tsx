"use client";
import { getPreviewVideo, sendEmailForFirstView } from "@/actions/workspace";
import { useQueryData } from "@/hooks/useQueryData";
import { VideoProps } from "@/types/index.type";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import CopyLink from "../copy-link";
import RichLink from "../rich-link";
import { truncateString } from "@/lib/utils";
import { Download, AlertTriangle, CheckCircle } from "lucide-react";
import TabMenu from "../../tabs";
import AiTools from "../../ai-tools";
import VideoTranscript from "../../video-transcript";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Activities from "../../activities";
import EditVideo from "../edit";
import PaymentButton from "../../payment-button";
import { StarsIcon, FileTextIcon, Pencil, Bot } from "lucide-react";
import { useSocket } from "@/lib/socket";
import Loader from "../../loader";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Props = {
  videoId: string;
};

const VideoPreview = ({ videoId }: Props) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("AI Tools");
  const { videoStates } = useSocket();

  const { data, isLoading: isQueryLoading } = useQueryData(
    ["preview-video"],
    () => getPreviewVideo(videoId)
  );

  const { data: video, status, author } = (data || {}) as VideoProps;

  const liveState = videoStates[videoId];

  // Determine initial status based on query result first, then socket state
  const initialProcessing = video?.processing ?? true; // Assume processing if video data not yet loaded
  const currentStatus =
    liveState?.status ?? (initialProcessing ? "processing" : "complete");
  const progressPercent =
    liveState?.progressPercent ?? (currentStatus === "complete" ? 100 : 0);
  const errorMessage = liveState?.errorMessage;

  // Combine initial loading and socket state for busy status
  const isBusy =
    isQueryLoading || // Check if the initial query is loading
    currentStatus === "uploading" ||
    currentStatus === "processing" ||
    currentStatus === "transcribing";
  const hasFailed = currentStatus === "failed";

  const getStatusText = () => {
    if (isQueryLoading) return "Loading video details..."; // Show loading text if query is running
    switch (currentStatus) {
      case "uploading":
        return `Uploading video to server (${progressPercent}%)...`;
      case "processing":
        return `Processing video${
          progressPercent < 100 ? ` (${progressPercent}% complete)` : "..."
        }`;
      case "transcribing":
        return "Transcription in progress (this may take several minutes)...";
      case "failed":
        return "Processing Failed";
      case "complete":
        return "Video Ready";
      default:
        return "Initializing...";
    }
  };

  const notifyFirstView = async () => await sendEmailForFirstView(videoId);

  // Show main loading indicator if query is loading and no video data yet
  if (isQueryLoading && !video) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        Loading video details...
      </div>
    );
  }

  // Handle case where video loading failed or video not found after loading
  if (!isQueryLoading && (status !== 200 || !video)) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        Video not found or failed to load.
      </div>
    );
  }

  const daysAgo = video?.createdAt
    ? Math.floor(
        (new Date().getTime() - new Date(video.createdAt).getTime()) /
          (24 * 60 * 60 * 1000)
      )
    : 0;

  useEffect(() => {
    if (video && video.views === 0) {
      notifyFirstView();
    }
  }, [video]);

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-4xl font-bold">
            {isBusy && !video?.title
              ? "Processing Video..."
              : video.title || "Untitled Video"}
          </h2>
          <div className="flex items-center gap-x-2 mt-1">
            <p className="text-[#9D9D9D] capitalize">
              {video.User?.firstname} {video.User?.lastname}
            </p>
            <p className="text-[#707070]">
              {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-x-2">
          {author && (
            <EditVideo
              videoId={videoId}
              title={video.title as string}
              description={video.description as string}
            />
          )}
        </div>
      </div>

      {(isBusy || hasFailed) && (
        <div
          className={cn(
            "p-3 rounded-lg border flex items-center gap-3",
            hasFailed
              ? "bg-destructive/10 border-destructive/30 text-destructive"
              : "bg-muted/50 border-border text-muted-foreground"
          )}
        >
          {isBusy && (
            <Loader state={true} className="!bg-transparent w-5 h-5" />
          )}
          {hasFailed && <AlertTriangle className="w-5 h-5 text-destructive" />}
          <div className="flex-1">
            <p className="text-sm font-medium">{getStatusText()}</p>
            {(currentStatus === "uploading" ||
              (currentStatus === "processing" && progressPercent < 100)) && (
              <Progress value={progressPercent} className="h-1 mt-1" />
            )}
            {hasFailed && errorMessage && (
              <p className="text-xs mt-1 text-destructive/80">{errorMessage}</p>
            )}
          </div>
        </div>
      )}

      <video
        preload="metadata"
        className="w-full aspect-video opacity-50 rounded-xl"
        controls
      >
        <source
          src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#1`}
        />
      </video>
      <div className="flex justify-between items-center">
        <div className="text-[#9D9D9D] text-sm">
          {video.views === 0 ? "No views" : `${video.views} views`}
        </div>
        <div className="flex items-center gap-x-3">
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] px-4 py-2 text-sm text-[#9D9D9D]">
            Copy Link
          </button>
          <button className="rounded-full bg-white hover:bg-gray-100 px-4 py-2 text-sm text-black">
            Get Embedded Code
          </button>
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] p-2">
            <Download className="w-5 h-5 text-[#9D9D9D]" />
          </button>
        </div>
      </div>

      {/* Restore original Description Section - Remove TabsContent wrapper */}
      {video.description || (isBusy && !hasFailed) ? (
        <div className="flex flex-col gap-y-4 mt-4">
          <div className="flex items-center justify-between">
            <p className="text-[#BDBDBD] text-xl font-semibold">Description</p>
            {author && (
              <EditVideo
                videoId={videoId}
                title={video.title as string}
                description={video.description as string}
              />
            )}
          </div>
          <p className="text-[#9D9D9D] text-base">
            {isBusy && !video?.description && !hasFailed
              ? "Description generating..."
              : hasFailed
              ? `Processing failed. ${errorMessage || ""}`
              : video.description || "No description available."}
          </p>
        </div>
      ) : (
        !isBusy &&
        !hasFailed && (
          <p className="text-center text-muted-foreground mt-4">
            No description available.
          </p>
        )
      )}

      {/* AI Tools Section - Remove TabsContent wrapper */}
      {!isBusy && !hasFailed && (
        <div className="mt-6">
          {/* You might want a heading here too, e.g., <h3 className="...">AI Tools</h3> */}
          <AiTools
            plan={video.User?.subscription?.plan || "FREE"}
            trial={video.User?.trial || false}
            videoId={videoId}
            author={`${video.User?.firstname || "Anonymous"} ${
              video.User?.lastname || ""
            }`.trim()}
          />
        </div>
      )}
    </div>
  );
};

export default VideoPreview;
