"use client";
import { sendEmailForFirstView, getPreviewVideo } from "@/actions/workspace";
import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";
import {
  Download,
  AlertTriangle,
  Loader2,
  Trash2,
  MoreVertical,
  Share2,
  Code,
} from "lucide-react";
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
} from "@/types";
import VideoTasks from "../../video-tasks";
import AiTools from "../../ai-tools";
import { toast } from "sonner";
import { getUserProfile } from "@/actions/user";
import { useQueryData } from "@/hooks/useQueryData";
import { User as PrismaUser } from "@prisma/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { deleteVideo, getVideoDownloadUrl } from "@/actions/video";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
  // Added logging for initial props
  console.log("VideoPreview Props:", {
    videoId,
    initialVideoData,
    workspaceId,
    projectId,
  });

  const router = useRouter();
  const { videoStates } = useSocket();
  const [isMerging, setIsMerging] = useState(false);
  const queryClient = useQueryClient();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, startDeleteTransition] = useTransition();
  const [isTranscriptionFailed, setIsTranscriptionFailed] = useState(false);

  const [isDownloading, startDownloadTransition] = useTransition();

  const {
    data: queryResult,
    isLoading: isQueryLoading,
    isError,
  } = useQuery<VideoResponse | undefined>({
    queryKey: ["preview-video", videoId],
    queryFn: () => getPreviewVideo(videoId),
    initialData: initialVideoData,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 5 * 60 * 1000,
  });

  const video = queryResult?.data as PreviewVideoPayload | undefined;
  const status = queryResult?.status;
  const isAuthor = queryResult?.author;
  const aiAnalyticsUsage = video?.User?.aiAnalyticsUsage ?? 0;

  const liveState = videoId ? videoStates[videoId] : undefined;

  const initialProcessing = video?.processing ?? true;
  const currentStatus =
    liveState?.status ?? (initialProcessing ? "processing" : "complete");
  const progressPercent =
    liveState?.progressPercent ?? (currentStatus === "complete" ? 100 : 0);
  const errorMessage = liveState?.errorMessage;

  const isBusyRecalculated =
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
    !(isBusyRecalculated || hasFailed);

  // --- Fetch AI Tasks using useQuery ---
  const fetchAiTasks = async (): Promise<ApiAiTask[]> => {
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

      await refetchAiTasks();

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

  // --- Download Handler ---
  const handleDownload = () => {
    console.log("handleDownload called");
    if (!videoId) {
      console.error("Download failed: No videoId");
      return;
    }
    console.log("Starting download transition for video:", videoId);
    startDownloadTransition(async () => {
      console.log("Inside download transition");
      const toastId = toast.loading("Generating download link...");
      try {
        console.log("Calling getVideoDownloadUrl server action...");
        const result = await getVideoDownloadUrl(videoId);
        console.log("Server action result:", result);

        if (result?.success && result.url) {
          toast.success("Link generated! Opening download...", { id: toastId });
          console.log("Opening URL:", result.url);
          window.open(result.url, "_blank");
        } else {
          toast.error(result?.error || "Failed to get download link.", {
            id: toastId,
          });
          console.error("Download link generation failed:", result?.error);
        }
      } catch (error) {
        toast.error("An unexpected error occurred.", { id: toastId });
        console.error("Download error caught:", error);
      }
    });
  };
  // --- End Download Handler ---

  // --- Re-add Share and Embed Code Handlers ---
  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(
      () => {
        toast.success("Link copied to clipboard!");
      },
      (err) => {
        toast.error("Failed to copy link.");
        console.error("Copy link error:", err);
      }
    );
  };

  const handleGetEmbedCode = () => {
    if (!video?.source) return;
    // Customize width/height as needed
    const embedCode = `<iframe src="${process.env.NEXT_PUBLIC_BASE_URL}/embed/${videoId}" width="640" height="360" frameborder="0" allowfullscreen></iframe>`;
    navigator.clipboard.writeText(embedCode).then(
      () => {
        toast.success("Embed code copied to clipboard!");
      },
      (err) => {
        toast.error("Failed to copy embed code.");
        console.error("Copy embed code error:", err);
      }
    );
  };
  // --- End Re-add Handlers ---

  // --- Delete Handler ---
  const handleDelete = () => {
    if (!videoId) return;
    startDeleteTransition(async () => {
      try {
        const result = await deleteVideo(videoId);
        // Check for success and perform client-side redirect
        if (result?.success) {
          toast.success("Video deleted successfully.");
          // Use the returned IDs for redirect
          if (result.workspaceId && result.projectId) {
            router.push(
              `/dashboard/${result.workspaceId}/projects/${result.projectId}`
            );
          } else {
            console.warn("Redirecting to dashboard as fallback (missing IDs)");
            router.push("/dashboard");
          }
        } else {
          toast.error(result?.error || "Failed to delete video.");
        }
      } catch (error) {
        toast.error("An unexpected error occurred while deleting the video.");
        console.error("Delete video error:", error);
      }
    });
  };
  // --- End Delete Handler ---

  if (isQueryLoading && !initialVideoData) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        Loading video details...
      </div>
    );
  }

  if (isError || status !== 200 || !video) {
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

  // Log video details when video data is available
  if (video?.source) {
    console.log("Video source value:", video.source);
    console.log(
      "Constructed video URL:",
      `${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#t=1`
    );
  }

  return (
    <>
      <TooltipProvider delayDuration={100}>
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
            <div className="flex items-center gap-x-1">
              {isAuthor && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <EditVideo
                      videoId={videoId}
                      title={video.title as string}
                      description={video.description as string}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Edit Details</p>
                  </TooltipContent>
                </Tooltip>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={"ghost"}
                    size={"sm"}
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="h-10 w-10 text-[#9D9D9D] hover:bg-muted/50 p-0"
                    title="Download Video"
                  >
                    {isDownloading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Download className="h-5 w-5" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Download Video</p>
                </TooltipContent>
              </Tooltip>
              <DropdownMenu>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 text-[#9D9D9D] hover:bg-muted/50 p-0"
                      >
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>More Options</p>
                  </TooltipContent>
                </Tooltip>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={handleShare}
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Share (Copy Link)
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={handleGetEmbedCode}
                  >
                    <Code className="mr-2 h-4 w-4" />
                    Get Embed Code
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-red-500 hover:!bg-red-500/10 focus:!bg-red-500/10 focus:!text-red-500 cursor-pointer"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Video
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {(isBusyRecalculated || hasFailed) && (
            <div
              className={cn(
                "p-3 rounded-lg border flex items-center gap-3",
                hasFailed
                  ? "bg-destructive/10 border-destructive/30 text-destructive"
                  : "bg-muted/50 border-border text-muted-foreground"
              )}
            >
              {isBusyRecalculated && (
                <Loader state={true} className="!bg-transparent w-5 h-5" />
              )}
              {hasFailed && (
                <AlertTriangle className="w-5 h-5 text-destructive" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{getStatusText()}</p>
                {(currentStatus === "uploading" ||
                  (currentStatus === "processing" &&
                    progressPercent < 100)) && (
                  <Progress value={progressPercent} className="h-1 mt-1" />
                )}
                {hasFailed && errorMessage && (
                  <p className="text-xs mt-1 text-destructive/80">
                    {errorMessage}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 flex flex-col gap-4 min-w-0 max-w-4xl">
              <video
                preload="metadata"
                className="w-full aspect-video rounded-xl bg-black"
                controls
              >
                <source
                  src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#t=1`}
                />
              </video>

              {video.description && !isBusyRecalculated && !hasFailed && (
                <div className="mt-6">
                  <h3 className="text-xl font-semibold mb-3">Summary</h3>
                  <div className="p-4 bg-[#141414] rounded-lg">
                    <div className="prose prose-invert max-w-none">
                      <ReactMarkdown>{video.description}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              )}
              {isBusyRecalculated && !hasFailed && (
                <div className="mt-6">
                  <h3 className="text-xl font-semibold mb-3">Summary</h3>
                  <div className="p-4 bg-[#141414] rounded-lg flex items-center justify-center text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    <span>Generating summary...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:w-[400px] xl:w-[500px] min-w-0 max-h-[calc(100vh-200px)] overflow-y-auto flex flex-col">
              {isBusyRecalculated && !hasFailed && (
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
              {!isBusyRecalculated &&
                !hasFailed &&
                (!video.User || !projectId || !workspaceId) && (
                  <div className="bg-[#1D1D1D] rounded-xl p-5 h-full flex items-center justify-center text-muted-foreground">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    <span>Could not load necessary data for AI tools.</span>
                  </div>
                )}
              {!isBusyRecalculated &&
                !hasFailed &&
                video.User &&
                projectId &&
                workspaceId && (
                  <AiTools
                    videoId={videoId}
                    plan={video.User?.plan ?? "FREE"}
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
                    aiAnalyticsUsage={aiAnalyticsUsage}
                    currentUser={video.User as unknown as PrismaUser}
                  />
                )}
            </div>
          </div>
        </div>

        <AlertDialog
          open={showDeleteConfirm}
          onOpenChange={setShowDeleteConfirm}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                video, its transcript, and all associated data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700"
              >
                {isDeleting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </TooltipProvider>
    </>
  );
};

export default VideoPreview;
