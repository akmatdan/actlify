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
} from "lucide-react";
import { toast } from "sonner";
import Activities from "../activities";
import { useQueryData } from "@/hooks/useQueryData";
import { getPreviewVideo } from "@/actions/workspace";
import { io } from "socket.io-client";
import VideoTranscript from "../video-transcript";
import TaskSuggestions from "../task-suggestions";
import VideoMetrics from "@/components/global/video-metrics";
import EditVideo from "../videos/edit";
import ReactMarkdown from "react-markdown";
import { FileQuestion } from "lucide-react";

const socket = io(
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001"
);

type Props = {
  plan: "PRO" | "FREE";
  trial: boolean;
  videoId: string;
  author?: string;
};

interface SuggestedTask {
  id: string;
  text: string;
  confidence: number;
  startTime: number;
  endTime: number;
  speaker: string | null;
}

interface VideoData {
  id: string;
  title: string | null;
  description: string | null;
  transcript: string | null;
  processing: boolean;
  source: string;
  aiSuggestedTasks?: string[];
  User: {
    firstname: string | null;
    lastname: string | null;
    clerkid?: string;
    subscription?: {
      plan: "PRO" | "FREE";
    };
    trial?: boolean;
  } | null;
  suggestedTasks?: SuggestedTask[];
}

interface VideoResponse {
  status: number;
  data: VideoData;
  author?: boolean;
}

const AiTools = ({ plan, trial, videoId, author = "Anonymous" }: Props) => {
  const [activeTab, setActiveTab] = useState("Insights");
  const [isRegenerating, setIsRegenerating] = useState(false);

  const { data, isLoading, refetch } = useQueryData(
    ["preview-video", videoId],
    () => getPreviewVideo(videoId)
  ) as {
    data: VideoResponse | undefined;
    isLoading: boolean;
    refetch: () => void;
  };

  const videoData = data?.data;
  const isAuthor = data?.author;
  const transcript = videoData?.transcript || null;
  const description = videoData?.description || null;
  const suggestedTasks = videoData?.suggestedTasks || [];
  const isProcessing = videoData?.processing ?? true;
  const aiTasks: string[] = [];

  useEffect(() => {
    console.log("Video Data:", videoData);
  }, [videoData]);

  useEffect(() => {
    if (!isLoading && videoData) {
      console.log("[AiTools] Received suggested tasks:", suggestedTasks);
    }
  }, [videoData, isLoading, suggestedTasks]);

  useEffect(() => {
    socket.on("video-updated", (data) => {
      console.log("Video updated:", data);
      if (data.videoId === videoId) {
        refetch();
        setIsRegenerating(false);
      }
    });

    socket.on("transcription-error", (data) => {
      if (data.videoId === videoId) {
        toast.error(data.message || "Failed to generate transcript");
        setIsRegenerating(false);
      }
    });

    return () => {
      socket.off("video-updated");
      socket.off("transcription-error");
    };
  }, [videoId, refetch]);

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

  // Function to extract metrics from transcript
  const getMetricCounts = (transcript: string | null) => {
    if (!transcript) return { actionItems: 0, decisions: 0, participants: 0 };

    // Count action items (lines containing "Action item:", "TODO:", etc.)
    const actionItemRegex = /action\s*item|todo|follow\s*up|next\s*step/gi;
    const actionItems = (transcript.match(actionItemRegex) || []).length;

    // Count decisions (lines containing "decided", "agreement", "conclusion", etc.)
    const decisionRegex =
      /decided|decision|agreement|agreed|conclude|conclusion/gi;
    const decisions = (transcript.match(decisionRegex) || []).length;

    // Count unique participants
    const speakerSet = new Set<string>();
    transcript.split("\n").forEach((line) => {
      const match = line.match(/^\s*\[(\d{2}:\d{2})\]\s*([^:]+?):/);
      if (match) {
        speakerSet.add(match[2].trim());
      }
    });

    return {
      actionItems,
      decisions,
      participants: speakerSet.size,
    };
  };

  // Function to estimate video duration from transcript
  const getDuration = (transcript: string | null) => {
    if (!transcript) return "0 min";

    // Find the last timestamp in the transcript
    const timestamps = transcript.match(/\[(\d{2}):(\d{2})\]/g);
    if (!timestamps || timestamps.length === 0) return "0 min";

    const lastTimestamp = timestamps[timestamps.length - 1];
    const match = lastTimestamp.match(/\[(\d{2}):(\d{2})\]/);

    if (match) {
      const hours = parseInt(match[1]);
      const minutes = parseInt(match[2]);
      const totalMinutes = hours * 60 + minutes;

      if (totalMinutes < 60) {
        return `${totalMinutes} min`;
      } else {
        const displayHours = Math.floor(totalMinutes / 60);
        const displayMinutes = totalMinutes % 60;
        return `${displayHours}h ${displayMinutes}m`;
      }
    }

    return "0 min";
  };

  return (
    <div className="bg-[#1D1D1D] rounded-xl">
      <div className="flex flex-col gap-y-4 p-5">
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
          </div>
        </div>

        <div className="flex gap-x-4 border-b border-[#2D2D2D] pb-2">
          <button
            onClick={() => setActiveTab("Insights")}
            className={`font-medium ${
              activeTab === "Insights" ? "text-white" : "text-[#707070]"
            }`}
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

        <div className="pt-4">
          {activeTab === "Insights" && (
            <div className="space-y-6">
              {transcript && (
                <>
                  <VideoMetrics
                    transcript={transcript}
                    actionItemsCount={getMetricCounts(transcript).actionItems}
                    decisionCount={getMetricCounts(transcript).decisions}
                    participantCount={getMetricCounts(transcript).participants}
                    duration={getDuration(transcript)}
                  />
                </>
              )}

              {!transcript && (
                <div className="flex flex-col items-center justify-center py-12">
                  <FileQuestion className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    No Transcript Available
                  </h3>
                  <p className="text-muted-foreground text-center max-w-md">
                    Generate a transcript first using the Transcript tab, or
                    upload a transcript file.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "Transcript" && transcript && (
            <VideoTranscript transcript={transcript} videoId={videoId} />
          )}

          {activeTab === "Activity" && (
            <Activities videoId={videoId} author={author} />
          )}

          {activeTab === "Tasks" && (
            <TaskSuggestions
              assemblyAiTasks={suggestedTasks}
              aiTasks={aiTasks}
              videoId={videoId}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AiTools;
