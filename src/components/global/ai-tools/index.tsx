"use client";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect } from "react";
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
import { VideoResponse, SuggestedTask } from "@/types/index.type";
import VideoTasks, { getPriorityVariant, getTypeVariant } from "../video-tasks";
import TaskDetailSheet from "../task-detail-sheet";
import { User as PrismaUser } from "@prisma/client";

const socket = io(
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001"
);

// Define the AI Task structure (adjust if your actual type is different)
interface AiTask {
  id: string;
  title: string;
  description: string;
  estimation: string;
  type: string;
  assignees: Array<{
    id: string;
    name: string;
    initials: string;
    avatar?: string;
  }>;
  priority: string;
}

// Define WorkspaceType (can be imported from a shared location)
type WorkspaceType = "PERSONAL" | "PUBLIC" | "TEAM";

// Define Plan type
type Plan = "PRO" | "FREE";

// Update Props to accept new data and handlers
type Props = {
  plan: Plan;
  trial: boolean;
  videoId: string;
  author?: string;
  aiTasks: AiTask[];
  isLoadingTasks: boolean;
  onMergeTasks?: (selectedAiTaskIds: string[]) => void;
  transcript: string | null;
  isProcessing: boolean; // Use this for disabling tabs
  workspaceId: string;
  projectId: string;
  analyticsUsage: number; // Add analyticsUsage
  currentUser: PrismaUser; // Add currentUser prop
};

const AiTools = ({
  plan,
  trial,
  videoId,
  author = "Anonymous",
  aiTasks, // Destructure new props
  isLoadingTasks,
  onMergeTasks,
  transcript,
  isProcessing,
  workspaceId,
  projectId,
  analyticsUsage, // Destructure the prop
  currentUser, // Destructure currentUser
}: Props) => {
  const [activeTab, setActiveTab] = useState("Insights");
  const [selectedTask, setSelectedTask] = useState<AiTask | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Use the passed analyticsUsage prop
  const maxFreeUses = 3;
  // Default to 0 if prop is somehow undefined/null, though it should be passed
  const currentUsage = analyticsUsage ?? 0;
  // const remainingUses = Math.max(0, maxFreeUses - currentUsage); // Keep if needed elsewhere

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

  return (
    <>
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
            <button
              onClick={() => setActiveTab("Transcript")}
              className={`font-medium ${
                activeTab === "Transcript" ? "text-white" : "text-[#707070]"
              }`}
              disabled={isProcessing || !transcript}
            >
              Transcript
            </button>
            <button
              onClick={() => setActiveTab("Tasks")}
              className={`font-medium ${
                activeTab === "Tasks" ? "text-white" : "text-[#707070]"
              }`}
              disabled={isProcessing}
            >
              Task Suggestions
            </button>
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
                {transcript && (
                  <>
                    <VideoMetrics transcript={transcript} />
                  </>
                )}
                {!transcript && (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                    <FileQuestion className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">
                      No Transcript Available
                    </h3>
                    <p className="max-w-md">
                      AI features like insights and tasks require a transcript.
                      Processing may still be in progress.
                    </p>
                  </div>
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
            {activeTab === "Transcript" && !transcript && (
              <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                <FileQuestion className="h-16 w-16 mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  No Transcript Available
                </h3>
              </div>
            )}

            {activeTab === "Tasks" && (
              <>
                {isLoadingTasks ? (
                  <div className="flex items-center justify-center py-12 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    <span>Generating AI Task Suggestions...</span>
                  </div>
                ) : aiTasks.length > 0 ? (
                  <VideoTasks
                    tasks={aiTasks}
                    onMergeTasks={onMergeTasks}
                    onTaskCardClick={handleTaskCardClick}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                    <FileQuestion className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">
                      No Task Suggestions
                    </h3>
                    <p className="max-w-md">
                      AI task suggestions could not be generated or are not
                      available for this video.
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

      <TaskDetailSheet
        task={selectedTask}
        open={isSheetOpen}
        onOpenChange={handleSheetOpenChange}
        plan={plan}
        currentUser={currentUser}
      />
    </>
  );
};

export default AiTools;
