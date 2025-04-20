"use client";
import { sendEmailForFirstView } from "@/actions/workspace";
import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Download, AlertTriangle, Loader2 } from "lucide-react";
import EditVideo from "../edit";
import { useSocket } from "@/lib/socket";
import Loader from "../../loader";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import VideoTranscript from "../../video-transcript";
import {
  VideoResponse,
  PreviewVideoPayload,
  AiTask as AiTaskType,
} from "@/types/index.type";
import VideoTasks from "../../video-tasks";
import AiTools from "../../ai-tools";
import { toast } from "sonner";
import { getUserProfile } from "@/actions/user";
import { useQueryData } from "@/hooks/useQueryData";
import { User as PrismaUser } from "@prisma/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

// Define the expected structure for an AI Task item from the API
// Note: This should match the structure returned by `/api/.../ai-tasks`
// including the placeholder assignees added by the API.
interface ApiAiTask {
  id: string;
  title: string;
  description: string;
  type: string;
  priority: string;
  estimation: string | null;
  status: string;
  assignees: Array<{ id: string; name: string; initials: string }>;
  // Add confidence, startTime, etc. if they are selected and returned by the API
  confidence?: number | null;
  startTime?: number | null;
  endTime?: number | null;
  speaker?: string | null;
}

interface VideoPreviewProps {
  videoId: string;
  initialVideoData?: VideoResponse;
  workspaceId: string;
  projectId: string;
}

const VideoPreview = ({
  videoId,
  initialVideoData,
  workspaceId,
  projectId,
}: VideoPreviewProps) => {
  const router = useRouter();
  const { videoStates } = useSocket();
  const [isMerging, setIsMerging] = useState(false);
  const queryClient = useQueryClient();

  const video = initialVideoData?.data as PreviewVideoPayload | undefined;
  const status = initialVideoData?.status;
  const isAuthor = initialVideoData?.author;
  const isQueryLoading = !initialVideoData;
  const analyticsUsage = video?.User?.analyticsUsage ?? 0;

  const liveState = videoId ? videoStates[videoId] : undefined;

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

  // Determine if AI tasks should be fetched
  const shouldFetchAiTasks =
    !!video?.id &&
    !!video.transcript &&
    !!workspaceId &&
    !!projectId &&
    !(isBusy || hasFailed);

  // --- Fetch AI Tasks using useQuery ---
  const fetchAiTasks = async (): Promise<ApiAiTask[]> => {
    console.log("[VideoPreview] Fetching AI tasks via useQuery with IDs:", {
      workspaceId,
      projectId,
      videoId: video?.id,
    });
    const response = await axios.get<
      ApiAiTask[] // Expecting an array of AI tasks directly
    >(
      `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${video?.id}/ai-tasks`
    );
    return response.data || []; // Return data or empty array
  };

  const {
    data: aiTasks = [],
    isLoading: isLoadingTasks,
    error: tasksError,
    refetch: refetchAiTasks,
  } = useQuery<ApiAiTask[], Error>({
    queryKey: ["aiTasks", videoId, workspaceId, projectId],
    queryFn: fetchAiTasks,
    enabled: shouldFetchAiTasks,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const handleMergeTasks = async (selectedAiTaskIds: string[]) => {
    if (!projectId || !workspaceId) {
      // Check workspaceId too
      toast.error("Project or Workspace ID is missing. Cannot merge tasks.");
      return;
    }
    if (selectedAiTaskIds.length === 0) {
      toast.warning("No tasks selected to merge.");
      return;
    }

    setIsMerging(true);
    toast.info(`Merging ${selectedAiTaskIds.length} tasks...`);

    try {
      const response = await fetch(
        `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/merge-ai`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ aiTaskIds: selectedAiTaskIds }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to merge tasks");
      }

      toast.success(
        `${result.createdCount || "Selected"} tasks merged into project.`
      );
      // Invalidate the aiTasks query to refetch and show merged status
      // Requires access to queryClient, typically obtained via useQueryClient()
      // queryClient.invalidateQueries(["aiTasks", videoId, workspaceId, projectId]);
      // For now, we might rely on the user navigating away or manual refresh
      // Or pass a refetch function from useQuery down if needed immediately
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
          {!isBusy && !hasFailed && video.User && projectId && workspaceId && (
            <AiTools
              videoId={videoId}
              plan={video.User?.subscription?.plan ?? "FREE"}
              trial={video.User?.trial ?? false}
              aiTasks={aiTasks as AiTaskType[]}
              isLoadingTasks={isLoadingTasks}
              error={tasksError ? tasksError.message : null}
              refetchAiTasks={refetchAiTasks}
              onMergeTasks={handleMergeTasks}
              transcript={video.transcript}
              isProcessing={false}
              workspaceId={workspaceId}
              projectId={projectId}
              analyticsUsage={video.User?.analyticsUsage ?? 0}
              currentUser={video.User as unknown as PrismaUser}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPreview;
