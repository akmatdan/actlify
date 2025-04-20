"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import {
  Clock,
  Users,
  CheckSquare,
  FileText,
  BarChart3,
  MessageCircle,
  HelpCircle,
  Smile,
  Frown,
  Meh,
  Loader2,
  ListChecks,
  Merge,
  CheckCircle2,
  Activity,
  CircleDot,
  Eye,
  Waves,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Task as PrismaTask } from "@prisma/client";

// Reuse AiTask interface (or import if shared)
interface AiTask {
  id: string;
  title: string;
  description: string;
  estimation: string | null;
  type: string;
  assignees: Array<{
    id: string;
    name: string;
    initials: string;
    avatar?: string;
  }>;
  priority: string;
  status?: string;
}

interface VideoMetricsProps {
  transcript: string | null | undefined;
  aiTasks: AiTask[]; // Add aiTasks prop
}

// Define interfaces for fetched data (ActionItem, Decision, ActualTask)
interface ActionItem {
  id: string;
  text: string;
}
interface Decision {
  id: string;
  text: string;
}
interface ActualTask {
  id: string;
  title: string;
  status: string;
}

// Basic sentiment keywords
const positiveWords = new Set([
  "great",
  "good",
  "excellent",
  "awesome",
  "love",
  "happy",
  "success",
  "agree",
  "support",
  "benefit",
  "achieved",
  "completed",
]);
const negativeWords = new Set([
  "problem",
  "issue",
  "bad",
  "terrible",
  "concern",
  "challenge",
  "difficult",
  "disagree",
  "blocker",
  "risk",
  "failed",
  "unable",
]);

// Define response types for API calls
interface ActionItemResponse {
  data?: { actionItems: ActionItem[] };
}
interface DecisionResponse {
  data?: { decisions: Decision[] };
}
interface ActualTaskResponse {
  data: { tasks: PrismaTask[] };
}
interface KeyTopicsResponse {
  data?: { keyTopicPhrases?: string[]; topics?: string[] };
}

const VideoMetrics: React.FC<VideoMetricsProps> = ({ transcript, aiTasks }) => {
  const params = useParams();
  const workspaceId = params.workspaceId as string;
  const projectId = params.projectId as string;
  const videoId = params.videoId as string;

  const enabled = !!videoId && !!workspaceId && !!projectId;

  // --- Fetch Action Items --- (Using useQuery)
  const fetchActionItems = async () => {
    const { data } = await axios.get<ActionItemResponse>(
      `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/action-items`
    );
    return data?.data?.actionItems || [];
  };
  const {
    data: actionItems = [],
    isLoading: isLoadingAI,
    error: errorAI,
  } = useQuery<ActionItem[], Error>({
    queryKey: ["actionItems", videoId, workspaceId, projectId],
    queryFn: fetchActionItems,
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  // --- Fetch Decisions --- (Using useQuery)
  const fetchDecisions = async () => {
    try {
      const { data } = await axios.get<DecisionResponse>(
        `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/decisions`
      );
      return data?.data?.decisions || [];
    } catch (error: any) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return []; // Return empty on 404
      }
      throw error; // Re-throw other errors
    }
  };
  const {
    data: decisions = [],
    isLoading: isLoadingDecisions,
    error: errorDecisions,
  } = useQuery<Decision[], Error>({
    queryKey: ["decisions", videoId, workspaceId, projectId],
    queryFn: fetchDecisions,
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  // --- Fetch ACTUAL Project Tasks linked to this video ---
  const fetchActualTasks = async () => {
    const { data } = await axios.get<ActualTaskResponse>(
      `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/tasks`
    );
    return data?.data?.tasks || [];
  };

  const {
    data: actualTasks = [],
    isLoading: isLoadingActual,
    error: errorActual,
  } = useQuery<PrismaTask[], Error>({
    queryKey: ["videoProjectTasks", videoId, workspaceId, projectId],
    queryFn: fetchActualTasks,
    enabled,
    staleTime: 5 * 60 * 1000,
  });
  // -----------------------------------------------------

  // --- Fetch Key Topics --- (Using useQuery)
  const fetchKeyTopics = async () => {
    const { data } = await axios.get<KeyTopicsResponse>(
      `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/key-topics`
    );
    return data?.data?.keyTopicPhrases || [];
  };
  const {
    data: keyTopicPhrases = [],
    isLoading: isLoadingTopics,
    error: errorTopics,
  } = useQuery<string[], Error>({
    queryKey: ["keyTopics", videoId, workspaceId, projectId],
    queryFn: fetchKeyTopics,
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  // Combined loading state
  const isLoading =
    isLoadingAI || isLoadingDecisions || isLoadingActual || isLoadingTopics;

  // Consolidate errors (optional, based on how you want to display them)
  const combinedError = useMemo(() => {
    const errors: string[] = [];
    if (errorAI) errors.push(`Action Items: ${errorAI.message}`);
    if (errorDecisions) errors.push(`Decisions: ${errorDecisions.message}`);
    if (errorActual) errors.push(`Actual Tasks: ${errorActual.message}`);
    if (errorTopics) errors.push(`Key Topics: ${errorTopics.message}`);
    return errors.length > 0 ? errors.join(" | ") : null;
  }, [errorAI, errorDecisions, errorActual, errorTopics]);

  // Calculate stats using useMemo for efficiency
  const taskStats = useMemo(() => {
    const suggestions = aiTasks.filter(
      (task) => task.status !== "Merged"
    ).length;
    const merged = aiTasks.filter((task) => task.status === "Merged").length;
    const toDo = actualTasks.filter((task) => task.status === "To do").length;
    const inProgress = actualTasks.filter(
      (task) => task.status === "In progress"
    ).length;
    const inReview = actualTasks.filter(
      (task) => task.status === "In review"
    ).length;
    const done = actualTasks.filter((task) => task.status === "Done").length;

    return {
      suggestions,
      merged,
      toDo,
      inProgress,
      inReview,
      done,
    };
  }, [aiTasks, actualTasks]);

  const sentiment = useMemo(() => {
    if (!transcript) return { score: 0, label: "Neutral" };
    const words = transcript.toLowerCase().match(/\\b\\w+\\b/g) || [];
    let positiveScore = 0;
    let negativeScore = 0;
    words.forEach((word) => {
      if (positiveWords.has(word)) positiveScore++;
      if (negativeWords.has(word)) negativeScore++;
    });

    const totalWords = words.length;
    if (totalWords === 0) return { score: 0, label: "Neutral" };

    const score = (positiveScore - negativeScore) / totalWords;
    let label = "Neutral";
    if (score > 0.02) label = "Positive";
    else if (score < -0.02) label = "Negative";
    return { score, label };
  }, [transcript]);

  const speakingTimeDistribution = useMemo(() => {
    if (!transcript) return [];
    const lines = transcript.split("\\n");
    const speakerTimes: { [key: string]: number } = {};
    let currentSpeaker: string | null = null;
    let startTime: number | null = null;

    // Updated Regex:
    // Match [MM:SS] and capture MM:SS
    const timeRegex = /\\\[(\d{1,2}:\d{2})\\\]/;
    // Match "Speaker X:" (case-insensitive) at the start of the line or after timestamp
    const speakerRegex = /(?:^|\\\]\\s*)Speaker ([A-Z]):/i;

    lines.forEach((line) => {
      const speakerMatch = line.match(speakerRegex);
      const timeMatch = line.match(timeRegex);

      // Check if BOTH timestamp and speaker are found on the line potentially
      // This logic assumes timestamp *precedes* speaker if both are present
      if (timeMatch) {
        const timestampStr = timeMatch[1]; // Captured MM:SS
        const parts = timestampStr.split(":");
        const currentTime =
          parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);

        // Only update speaker time if a speaker was identified *before* this timestamp
        if (currentSpeaker && startTime !== null) {
          const duration = currentTime - startTime;
          // Filter out unreasonably large durations (e.g., > 1 hour)
          if (duration >= 0 && duration < 3600) {
            speakerTimes[currentSpeaker] =
              (speakerTimes[currentSpeaker] || 0) + duration;
          }
        }

        // Update start time for the *next* segment
        startTime = currentTime;

        // Update current speaker *if* found on this line
        if (speakerMatch) {
          // Use "Speaker X" as the key
          currentSpeaker = `Speaker ${speakerMatch[1].toUpperCase()}`;
        } else {
          // If no speaker identified on a line with a timestamp,
          // potentially carry over the previous speaker or mark as unknown?
          // For now, let's assume the previous speaker continues or reset
          // currentSpeaker = null; // Option: Reset if speaker missing
        }
      }
    });

    // --- Handling the very last segment ---
    // This original logic might be flawed if the last line doesn't have a timestamp.
    // It might be better to calculate duration based on the *next* timestamp found.
    // Let's simplify: the loop calculates duration UP TO the current timestamp.
    // The time for the very last utterance isn't easily determined without total duration.

    /* Remove flawed last speaker calculation:
    if (currentSpeaker && startTime !== null) {
      const lastTimestampMatch = lines[lines.length - 1]?.match(timeRegex);
      let endTime = startTime + 10; // Default assumption
      if (lastTimestampMatch) {
        const timestampStr = lastTimestampMatch[1];
        const parts = timestampStr.split(':'); // Use colon
        endTime = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      }
      const duration = endTime - startTime;
      if (duration >= 0 && duration < 3600) { // Add safety check
          speakerTimes[currentSpeaker] =
            (speakerTimes[currentSpeaker] || 0) + duration;
       }
    }
    */

    const totalSpeakingTime = Object.values(speakerTimes).reduce(
      (sum, time) => sum + time,
      0
    );

    if (totalSpeakingTime === 0) return [];

    return Object.entries(speakerTimes)
      .map(([speaker, time]) => ({
        speaker,
        percentage: Math.round((time / totalSpeakingTime) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }, [transcript]);

  // --- Rendering Logic ---
  const getSentimentIcon = (label: string) => {
    if (label === "Positive")
      return <Smile className="h-5 w-5 text-green-500" />;
    if (label === "Negative") return <Frown className="h-5 w-5 text-red-500" />;
    return <Meh className="h-5 w-5 text-yellow-500" />;
  };

  const topSpeakers = speakingTimeDistribution.slice(0, 5);

  // Define items for the Task Overview grid
  const overviewItems = [
    {
      title: "AI Task Suggestions",
      count: taskStats.suggestions,
      Icon: Waves,
      color: "text-purple-400",
    },
    {
      title: "Merged Tasks",
      count: taskStats.merged,
      Icon: Merge,
      color: "text-blue-400",
    },
    {
      title: "To Do Tasks",
      count: taskStats.toDo,
      Icon: ListChecks,
      color: "text-gray-400",
    },
    {
      title: "In Progress Tasks",
      count: taskStats.inProgress,
      Icon: Activity,
      color: "text-yellow-400",
    },
    {
      title: "In Review Tasks",
      count: taskStats.inReview,
      Icon: Eye,
      color: "text-orange-400",
    },
    {
      title: "Done Tasks",
      count: taskStats.done,
      Icon: CheckCircle2,
      color: "text-green-400",
    },
  ];

  if (!transcript && !isLoading && !combinedError) {
    return (
      <div className="text-center text-muted-foreground py-8">
        No transcript available to generate insights.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
        <Card className="bg-secondary border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Action Items
            </CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoadingAI ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold">{actionItems.length}</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-secondary border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Decisions
            </CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoadingDecisions ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold">{decisions.length}</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-secondary border-border/50 col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">
              Sentiment
            </CardTitle>
            {getSentimentIcon(sentiment.label)}
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold">{sentiment.label}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-secondary border-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Task Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {overviewItems.map(({ title, count, Icon, color }) => (
            <div key={title} className="flex items-center space-x-2">
              <Icon className={`h-5 w-5 ${color}`} />
              <div>
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="text-lg font-semibold">{count}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-secondary border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Speaking Time Distribution (Top 5)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center items-center h-24">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : topSpeakers.length > 0 ? (
              <ul className="space-y-2">
                {topSpeakers.map((speakerData) => (
                  <li
                    key={speakerData.speaker}
                    className="flex justify-between items-center"
                  >
                    <span className="text-sm">{speakerData.speaker}</span>
                    <span className="text-sm font-medium">
                      {speakerData.percentage}%
                    </span>
                    <div className="w-1/2 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${speakerData.percentage}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No speaker data found.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-secondary border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Key Topics</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingTopics ? (
              <div className="flex justify-center items-center h-24">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : keyTopicPhrases.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {keyTopicPhrases.map((phrase, index) => (
                  <span
                    key={index}
                    className="bg-primary/10 text-primary text-xs font-medium px-2.5 py-0.5 rounded-full"
                  >
                    {phrase}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No key topics identified.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {combinedError && (
        <div className="text-red-500 text-sm p-3 bg-destructive/10 border border-destructive/30 rounded-md">
          Error loading some metrics: {combinedError}
        </div>
      )}
    </div>
  );
};

export default VideoMetrics;
