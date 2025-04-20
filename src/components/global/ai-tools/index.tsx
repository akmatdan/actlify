"use client";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect, useMemo } from "react";
import Loader from "../loader";
import {
  Bot,
  FileTextIcon,
  Pencil,
  StarsIcon,
  Sparkles,
  Brain,
  MessageSquare,
  Wand2,
  Loader2,
  Info,
  FileQuestion,
  Merge,
  AlertTriangle,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import Activities from "../activities";
import { useQueryData } from "@/hooks/useQueryData";
import { getPreviewVideo } from "@/actions/workspace";
import { io } from "socket.io-client";
import VideoTranscript from "../video-transcript";
import VideoMetrics from "@/components/global/video-metrics";
import EditVideo from "../videos/edit";
import ReactMarkdown from "react-markdown";
import { VideoResponse, SuggestedTask, AiTask } from "@/types/index.type";
import VideoTasks, { getPriorityVariant, getTypeVariant } from "../video-tasks";
import TaskDetailSheet, { ReceivedTask } from "../task-detail-sheet";
import { User as PrismaUser, Task } from "@prisma/client";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSubscription } from "@/hooks/useSubscription";
import Link from "next/link";
import {
  UseQueryResult,
  QueryObserverResult,
  RefetchOptions,
} from "@tanstack/react-query";

const socket = io(
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001"
);

// Define WorkspaceType (can be imported from a shared location)
type WorkspaceType = "PERSONAL" | "PUBLIC" | "TEAM";

// Define Plan type
type Plan = "PRO" | "FREE";

// Define a simpler type for the user data passed from VideoPreview
// Only include fields actually needed by AiTools or its children (Activities)
interface PassedUser {
  clerkid: string; // Needed by Activities for comparison
  firstname: string | null;
  lastname: string | null;
  image: string | null;
  // Add any other fields directly used by Activities or TaskDetailSheet if needed
}

// Define the type for the refetch function
type RefetchFn = (
  options?: RefetchOptions
) => Promise<QueryObserverResult<any[], Error>>;

// Update Props type definition
type Props = {
  plan: Plan;
  trial: boolean;
  videoId: string;
  author?: string;
  aiTasks: AiTask[];
  isLoadingTasks: boolean;
  onMergeTasks?: (selectedAiTaskIds: string[]) => void;
  transcript: string | null;
  isProcessing: boolean;
  workspaceId: string;
  projectId: string;
  analyticsUsage: number;
  currentUser: PrismaUser;
  error: string | null;
  refetchAiTasks: RefetchFn;
};

// Helper function to generate initials (copied from TaskDetailSheet/KanbanCard)
const getInitials = (
  firstName?: string | null,
  lastName?: string | null
): string => {
  const firstInitial = firstName?.[0]?.toUpperCase() || "";
  const lastInitial = lastName?.[0]?.toUpperCase() || "";
  return `${firstInitial}${lastInitial}` || "?";
};

const AiTools = ({
  plan,
  trial,
  videoId,
  author = "Anonymous",
  aiTasks,
  isLoadingTasks,
  onMergeTasks,
  transcript,
  isProcessing,
  workspaceId,
  projectId,
  analyticsUsage,
  currentUser,
  error,
  refetchAiTasks,
}: Props) => {
  const [activeTab, setActiveTab] = useState("Insights");
  const [selectedTask, setSelectedTask] = useState<AiTask | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Use the passed analyticsUsage prop
  const maxFreeUses = 3;
  // Default to 0 if prop is somehow undefined/null, though it should be passed
  const currentUsage = analyticsUsage ?? 0;
  const hasUsedAllTrials = useMemo(
    () => plan === "FREE" && currentUsage >= maxFreeUses,
    [plan, currentUsage]
  );

  const handleTimestampClick = (timestamp: string) => {
    const video = document.querySelector("video");
    if (video) {
      const [minutes, seconds] = timestamp
        .replace(/[\[\]]/g, "")
        .split(":")
        .map(Number);
      video.currentTime = minutes * 60 + seconds;
      video.play();
    }
  };

  const handleTaskCardClick = (task: AiTask) => {
    setSelectedTask(task);
    setIsSheetOpen(true);
  };

  const handleSheetOpenChange = (open: boolean) => {
    setIsSheetOpen(open);
    if (!open) {
      setSelectedTask(null);
    }
  };
  const { onSubscribe } = useSubscription();

  // Memoize placeholder messages for clarity
  const upgradeUrl =
    "http://localhost:3000/dashboard/0780d7ae-bfba-46a8-947f-1a259ab7630a/billing";

  const transcriptUnavailablePlaceholder = useMemo(() => {
    if (hasUsedAllTrials) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
          <Lock className="h-16 w-16 mb-4 text-yellow-500" />
          <h3 className="text-xl font-semibold mb-2 text-white">
            Upgrade to Unlock
          </h3>
          <p className="max-w-md mb-4">
            View the full transcript and unlock powerful AI insights like
            summaries, tasks, and topics by upgrading to Pro.
          </p>
          {/* Link to specific billing page */}
          <Link href={upgradeUrl}>
            <Button>Upgrade to Pro</Button>
          </Link>
        </div>
      );
    }
    // Default message if transcript is processing or unavailable for other reasons
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
        <FileQuestion className="h-16 w-16 mb-4" />
        <h3 className="text-xl font-semibold mb-2">No Transcript Available</h3>
        <p className="max-w-md">
          AI features require a transcript. Processing may still be in progress.
        </p>
      </div>
    );
  }, [hasUsedAllTrials]);

  const taskSuggestionsTranscriptRequiredPlaceholder = useMemo(
    () => (
      <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
        <FileQuestion className="h-16 w-16 mb-4" />
        <h3 className="text-xl font-semibold mb-2">Transcript Required</h3>
        <p className="max-w-md">
          AI Task Suggestions require the video transcript to be available.
        </p>
        {hasUsedAllTrials && (
          // Link to specific billing page
          <Link href={upgradeUrl} className="mt-4">
            <Button variant="link" className="text-primary h-auto p-0">
              Upgrade to Pro for unlimited AI features.
            </Button>
          </Link>
        )}
      </div>
    ),
    [hasUsedAllTrials]
  );

  // Tooltip messages
  const transcriptTooltip = hasUsedAllTrials
    ? "Upgrade to Pro to view transcript."
    : "Transcript not available yet.";
  const tasksTooltip = hasUsedAllTrials
    ? "Upgrade to Pro for AI suggestions."
    : "Transcript needed for suggestions.";

  // Transform AiTask to ReceivedTask for the sheet
  const transformedTaskForSheet = useMemo(() => {
    if (!selectedTask) return null;

    return {
      id: selectedTask.id,
      title: selectedTask.title,
      description: selectedTask.description || "",
      estimation: selectedTask.estimation || "",
      type: selectedTask.type || "",
      priority: selectedTask.priority || "medium",
      status: selectedTask.status || "Suggested",
      // Directly use the assignees array from AiTask if the structure matches
      assignees: selectedTask.assignees || [], // Assuming AiTask.assignees matches ReceivedTask.assignees structure
      projectId: projectId,
      videoId: videoId,
      // Ensure all required fields from ReceivedTask are present
    } as ReceivedTask; // Asserting the type here
  }, [selectedTask, projectId, videoId]);

  return (
    <>
      <TooltipProvider>
        <div className="bg-[#1D1D1D] rounded-xl flex flex-col">
          <div className="flex flex-col gap-y-4 p-5 flex-1 overflow-hidden">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-3xl font-bold">Video Analytics</h2>
                  {plan === "PRO" && (
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      PRO
                    </span>
                  )}
                </div>
                <p className="text-[#BDBDBD]">
                  {plan === "PRO"
                    ? "Unlock the full potential of your content with advanced AI capabilities"
                    : "Taking your video to the next step with the power of AI!"}
                </p>
                {plan === "FREE" && (
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground bg-secondary p-2 rounded-md border border-border">
                    <Info className="h-4 w-4" />
                    <span>
                      {currentUsage} / {maxFreeUses} free AI uses used.
                      {hasUsedAllTrials && " Upgrade for more."}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-x-4 border-b border-[#2D2D2D] pb-2">
              <button
                onClick={() => setActiveTab("Insights")}
                className={`font-medium ${
                  activeTab === "Insights" ? "text-white" : "text-[#707070]"
                }`}
                disabled={isProcessing}
              >
                Insights
              </button>
              <Tooltip delayDuration={100}>
                <TooltipTrigger asChild>
                  <span tabIndex={0}>
                    <button
                      onClick={() => setActiveTab("Transcript")}
                      className={`font-medium ${
                        activeTab === "Transcript"
                          ? "text-white"
                          : "text-[#707070]"
                      }`}
                      disabled={isProcessing || !transcript}
                      style={{
                        pointerEvents:
                          isProcessing || !transcript ? "none" : "auto",
                      }}
                    >
                      Transcript
                    </button>
                  </span>
                </TooltipTrigger>
                {!isProcessing && !transcript && (
                  <TooltipContent side="bottom">
                    <p className="text-xs">{transcriptTooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
              <Tooltip delayDuration={100}>
                <TooltipTrigger asChild>
                  <span tabIndex={0}>
                    <button
                      onClick={() => setActiveTab("Tasks")}
                      className={`font-medium ${
                        activeTab === "Tasks" ? "text-white" : "text-[#707070]"
                      }`}
                      disabled={isProcessing || !transcript}
                      style={{
                        pointerEvents:
                          isProcessing || !transcript ? "none" : "auto",
                      }}
                    >
                      Task Suggestions
                    </button>
                  </span>
                </TooltipTrigger>
                {!isProcessing && !transcript && (
                  <TooltipContent side="bottom">
                    <p className="text-xs">{tasksTooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
              <button
                onClick={() => setActiveTab("Activity")}
                className={`font-medium ${
                  activeTab === "Activity" ? "text-white" : "text-[#707070]"
                }`}
                disabled={isProcessing}
              >
                Activity
              </button>
            </div>

            <div className="pt-4 flex-1 overflow-y-auto">
              {activeTab === "Insights" && (
                <div className="space-y-6">
                  {transcript ? (
                    <VideoMetrics transcript={transcript} aiTasks={aiTasks} />
                  ) : (
                    transcriptUnavailablePlaceholder
                  )}
                </div>
              )}

              {activeTab === "Transcript" && transcript && (
                <VideoTranscript
                  transcript={transcript}
                  videoId={videoId}
                  workspaceId={workspaceId}
                  projectId={projectId}
                />
              )}
              {activeTab === "Transcript" &&
                !transcript &&
                transcriptUnavailablePlaceholder}

              {activeTab === "Tasks" && (
                <>
                  {isLoadingTasks ? (
                    <div className="flex items-center justify-center py-12 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      <span>Generating AI Task Suggestions...</span>
                    </div>
                  ) : !transcript ? (
                    taskSuggestionsTranscriptRequiredPlaceholder
                  ) : error ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center text-destructive">
                      <AlertTriangle className="h-16 w-16 mb-4" />
                      <h3 className="text-xl font-semibold mb-2">
                        Error Loading Tasks
                      </h3>
                      <p className="max-w-md">{error}</p>
                    </div>
                  ) : aiTasks.length > 0 ? (
                    <VideoTasks
                      tasks={aiTasks}
                      onMergeTasks={onMergeTasks}
                      onTaskCardClick={handleTaskCardClick}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                      <Brain className="h-16 w-16 mb-4" />
                      <h3 className="text-xl font-semibold mb-2">
                        No AI Task Suggestions Generated
                      </h3>
                      <p className="max-w-md">
                        AI analysis did not find any actionable tasks in this
                        video.
                      </p>
                    </div>
                  )}
                </>
              )}

              {activeTab === "Activity" && (
                <Activities
                  videoId={videoId}
                  author={author}
                  currentUser={currentUser}
                />
              )}
            </div>
          </div>
        </div>
      </TooltipProvider>

      <TaskDetailSheet
        task={transformedTaskForSheet}
        open={isSheetOpen}
        onOpenChange={handleSheetOpenChange}
        plan={plan}
        currentUser={currentUser}
        workspaceId={workspaceId}
        projectId={projectId}
        taskSource="aiSuggestion"
        refetchAiTasks={refetchAiTasks}
      />
    </>
  );
};

export default AiTools;
