"use client";
import { sendEmailForFirstView } from "@/actions/workspace";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Download, AlertTriangle, Loader2 } from "lucide-react";
import EditVideo from "../edit";
import { useSocket } from "@/lib/socket";
import Loader from "../../loader";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import VideoTranscript from "../../video-transcript";
import { VideoResponse } from "@/types/index.type";
import VideoTasks from "../../video-tasks";

type Props = {
  videoId: string;
  initialVideoData?: VideoResponse;
};

const VideoPreview = ({ videoId, initialVideoData }: Props) => {
  const router = useRouter();
  const [activeContentTab, setActiveContentTab] = useState("Transcript");
  const { videoStates } = useSocket();
  const [aiTasks, setAiTasks] = useState<any[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);

  const video = initialVideoData?.data;
  const status = initialVideoData?.status;
  const isAuthor = initialVideoData?.author;
  const isQueryLoading = !initialVideoData;

  const liveState = videoStates[videoId];

  const initialProcessing = video?.processing ?? true;
  const currentStatus =
    liveState?.status ?? (initialProcessing ? "processing" : "complete");
  const progressPercent =
    liveState?.progressPercent ?? (currentStatus === "complete" ? 100 : 0);
  const errorMessage = liveState?.errorMessage;

  const isBusy =
    isQueryLoading ||
    currentStatus === "uploading" ||
    currentStatus === "processing" ||
    currentStatus === "transcribing";
  const hasFailed = currentStatus === "failed";

  const getStatusText = () => {
    if (isQueryLoading) return "Loading video details...";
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

  useEffect(() => {
    const fetchAITasks = async () => {
      if (!video?.id || isBusy || hasFailed) return;

      setIsLoadingTasks(true);
      try {
        const response = await fetch(`/api/videos/${video.id}/tasks`);
        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }
        const tasks = await response.json();
        setAiTasks(
          tasks.map((task: any) => ({
            ...task,
            assignees: [{ id: "1", name: "AI Generated", initials: "AI" }],
          }))
        );
      } catch (error) {
        console.error("Error fetching AI tasks:", error);
      } finally {
        setIsLoadingTasks(false);
      }
    };

    fetchAITasks();
  }, [video?.id, isBusy, hasFailed]);

  if (isQueryLoading) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        Loading video details...
      </div>
    );
  }

  if (status !== 200 || !video) {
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

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-4xl font-bold">
            {video.title || "Untitled Video"}
          </h2>
          <div className="flex items-center gap-x-2 mt-1">
            <p className="text-[#9D9D9D] capitalize">
              {video.User?.firstname} {video.User?.lastname}
            </p>
            <p className="text-[#707070]">
              {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
            </p>
            <p className="text-[#707070]">
              · {video.views === 0 ? "No views" : `${video.views} views`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-x-2">
          {isAuthor && (
            <EditVideo
              videoId={videoId}
              title={video.title as string}
              description={video.description as string}
            />
          )}
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] px-4 py-2 text-sm text-[#9D9D9D]">
            Export
          </button>
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] px-4 py-2 text-sm text-[#9D9D9D]">
            Share
          </button>
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] px-4 py-2 text-sm text-[#9D9D9D]">
            Recording
          </button>
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] p-2">
            ...
          </button>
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

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <video
            preload="metadata"
            className="w-full aspect-video rounded-xl bg-black"
            controls
          >
            <source
              src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#t=1`}
            />
          </video>
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-x-3 flex-wrap">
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

          {video.description && !isBusy && !hasFailed && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-3">AI Summary</h3>
              <div className="p-4 bg-[#141414] rounded-lg">
                <div className="prose prose-invert max-w-none">
                  <ReactMarkdown>{video.description}</ReactMarkdown>
                </div>
              </div>
            </div>
          )}
          {isBusy && !hasFailed && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-3">AI Summary</h3>
              <div className="p-4 bg-[#141414] rounded-lg flex items-center justify-center text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                <span>Generating summary...</span>
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-[400px] xl:w-[500px] min-w-0 max-h-[calc(100vh-200px)] overflow-y-auto">
          {!isBusy && !hasFailed && (
            <div className="bg-[#1D1D1D] rounded-xl p-5">
              <h3 className="text-xl font-semibold mb-4 text-white">
                Meeting Details
              </h3>
              <p className="text-muted-foreground">
                Detailed analysis like topics, insights, speaking time, etc.,
                will appear here. (MeetingDetailsSidebar component to be
                implemented)
              </p>
            </div>
          )}
          {isBusy && !hasFailed && (
            <div className="bg-[#1D1D1D] rounded-xl p-5 h-full flex items-center justify-center text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              <span>Loading meeting details...</span>
            </div>
          )}
        </div>
      </div>

      {!isBusy && !hasFailed && (
        <div className="mt-8 flex flex-col flex-grow">
          <div className="flex gap-x-4 border-b border-[#2D2D2D] pb-2 mb-6">
            <button
              onClick={() => setActiveContentTab("Transcript")}
              className={`pb-2 font-medium ${
                activeContentTab === "Transcript"
                  ? "text-white border-b-2 border-white"
                  : "text-[#707070]"
              }`}
              disabled={!video.transcript}
            >
              Transcript
            </button>
            <button
              onClick={() => setActiveContentTab("Tasks")}
              className={`pb-2 font-medium ${
                activeContentTab === "Tasks"
                  ? "text-white border-b-2 border-white"
                  : "text-[#707070]"
              }`}
            >
              Tasks
            </button>
          </div>

          <div className="flex-grow">
            {activeContentTab === "Transcript" && video.transcript && (
              <VideoTranscript
                transcript={video.transcript}
                videoId={videoId}
                workspaceId={video.Folder?.WorkSpace?.id || "unknown-workspace"}
                projectId={video.projectId}
              />
            )}
            {activeContentTab === "Transcript" && !video.transcript && (
              <div className="text-center py-8 text-muted-foreground">
                Transcript not available.
              </div>
            )}
            {activeContentTab === "Tasks" && (
              <div>
                {isLoadingTasks ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin mx-auto mb-2" />
                    <span>Generating AI tasks...</span>
                  </div>
                ) : (
                  <VideoTasks tasks={aiTasks} />
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {isBusy && !hasFailed && (
        <div className="mt-8 flex items-center justify-center text-muted-foreground py-8">
          <Loader2 className="h-5 w-5 animate-spin mr-2" />
          <span>Loading content...</span>
        </div>
      )}
    </div>
  );
};

export default VideoPreview;
