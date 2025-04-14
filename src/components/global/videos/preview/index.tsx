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
import { VideoResponse, PreviewVideoPayload } from "@/types/index.type";
import VideoTasks from "../../video-tasks";
import AiTools from "../../ai-tools";
import { toast } from "sonner";
import { getUserProfile } from "@/actions/user";
import { useQueryData } from "@/hooks/useQueryData";
import { User as PrismaUser } from "@prisma/client";

type Props = {
  videoId: string;
  initialVideoData?: VideoResponse;
};

const VideoPreview = ({ videoId, initialVideoData }: Props) => {
  const router = useRouter();
  const { videoStates } = useSocket();
  const [aiTasks, setAiTasks] = useState<Array<any>>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);
  const [isMerging, setIsMerging] = useState(false);

  const video = initialVideoData?.data as PreviewVideoPayload | undefined;
  const status = initialVideoData?.status;
  const isAuthor = initialVideoData?.author;
  const isQueryLoading = !initialVideoData;
  const projectId = video?.projectId;
  const workspaceId =
    video?.Project?.workspaceId ?? video?.Folder?.WorkSpace?.id;
  const analyticsUsage = video?.User?.analyticsUsage ?? 0;

  // Fetch current logged-in user data with correct type assertion
  const { data: userProfileResponse } = useQueryData(
    ["user-profile"],
    getUserProfile,
    {
      enabled: !!workspaceId,
    }
  ) as { data?: { status: number; data?: PrismaUser } }; // Assert full response shape

  // Extract the actual user profile from the response data
  const currentUser = userProfileResponse?.data;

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
      if (!video?.id || isQueryLoading || isBusy || hasFailed) return;

      if (aiTasks.length > 0 || isLoadingTasks) return;

      console.log(`[VideoPreview] Fetching AI tasks for video ${video.id}...`);
      setIsLoadingTasks(true);
      try {
        const response = await fetch(`/api/videos/${video.id}/tasks`);
        if (!response.ok) {
          const errorData = await response.text();
          console.error("Error fetching AI tasks:", response.status, errorData);
          throw new Error(`Failed to fetch tasks: ${response.statusText}`);
        }
        const tasksData = await response.json();
        console.log("[VideoPreview] AI Tasks fetched:", tasksData);
        setAiTasks(tasksData || []);
      } catch (error) {
        console.error("Error fetching AI tasks:", error);
        toast.error("Failed to load AI-generated tasks.");
        setAiTasks([]);
      } finally {
        setIsLoadingTasks(false);
      }
    };

    fetchAITasks();
  }, [
    video?.id,
    isQueryLoading,
    isBusy,
    hasFailed,
    isLoadingTasks,
    aiTasks.length,
  ]);

  const handleMergeTasks = async (selectedAiTaskIds: string[]) => {
    if (!projectId) {
      toast.error("Project ID is missing. Cannot merge tasks.");
      return;
    }
    if (selectedAiTaskIds.length === 0) {
      toast.warning("No tasks selected to merge.");
      return;
    }

    setIsMerging(true);
    toast.info(`Merging ${selectedAiTaskIds.length} tasks...`);

    try {
      const response = await fetch("/api/tasks/merge-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ aiTaskIds: selectedAiTaskIds, projectId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to merge tasks");
      }

      toast.success(
        `${result.createdCount || "Selected"} tasks merged into project.`
      );
      setAiTasks([]);
    } catch (error: any) {
      console.error("Error merging tasks:", error);
      toast.error(`Merge failed: ${error.message}`);
    } finally {
      setIsMerging(false);
    }
  };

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

        <div className="lg:w-[400px] xl:w-[500px] min-w-0 max-h-[calc(100vh-200px)] overflow-y-auto flex flex-col">
          {isBusy && !hasFailed && (
            <div className="bg-[#1D1D1D] rounded-xl p-5 h-full flex items-center justify-center text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              <span>{getStatusText()}</span>
            </div>
          )}
          {hasFailed && (
            <div className="bg-[#1D1D1D] rounded-xl p-5 h-full flex items-center justify-center text-destructive">
              <AlertTriangle className="h-5 w-5 mr-2" />
              <span>Processing failed. Cannot load AI tools.</span>
            </div>
          )}
          {!isBusy &&
            !hasFailed &&
            (!video.User || !projectId || !workspaceId) && (
              <div className="bg-[#1D1D1D] rounded-xl p-5 h-full flex items-center justify-center text-muted-foreground">
                <AlertTriangle className="h-5 w-5 mr-2" />
                <span>Could not load necessary data for AI tools.</span>
              </div>
            )}
          {!isBusy &&
            !hasFailed &&
            video.User &&
            projectId &&
            workspaceId &&
            currentUser && (
              <AiTools
                videoId={videoId}
                plan={video.User?.subscription?.plan ?? "FREE"}
                trial={currentUser?.trial ?? false}
                aiTasks={aiTasks}
                isLoadingTasks={isLoadingTasks}
                onMergeTasks={handleMergeTasks}
                transcript={video.transcript}
                isProcessing={isBusy}
                workspaceId={workspaceId}
                projectId={projectId}
                analyticsUsage={currentUser?.analyticsUsage ?? 0}
                currentUser={currentUser}
              />
            )}
        </div>
      </div>
    </div>
  );
};

export default VideoPreview;
