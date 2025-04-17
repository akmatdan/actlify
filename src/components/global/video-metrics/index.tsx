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
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Reuse AiTask interface (or import if shared)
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

const VideoMetrics: React.FC<VideoMetricsProps> = ({ transcript, aiTasks }) => {
  // Destructure aiTasks
  const params = useParams();
  const workspaceId = params.workspaceId as string;
  const projectId = params.projectId as string;
  const videoId = params.videoId as string;

  const [actionItems, setActionItems] = useState<ActionItem[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  // Removed suggestedTasks state
  const [actualTasks, setActualTasks] = useState<ActualTask[]>([]);
  const [keyTopicPhrases, setKeyTopicPhrases] = useState<string[]>([]);
  // Consolidate loading states
  const [isLoadingAI, setIsLoadingAI] = useState(true);
  const [isLoadingDecisions, setIsLoadingDecisions] = useState(true);
  // Removed isLoadingSuggested state
  const [isLoadingActual, setIsLoadingActual] = useState(true);
  const [isLoadingTopics, setIsLoadingTopics] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isLoading =
    isLoadingAI ||
    isLoadingDecisions ||
    // Removed isLoadingSuggested reference
    isLoadingActual ||
    isLoadingTopics;

  // --- Fetch Action Items ---
  useEffect(() => {
    if (!videoId || !workspaceId || !projectId) return;
    setIsLoadingAI(true);
    setError(null);
    const fetchItems = async () => {
      try {
        const apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/action-items`;
        const response = await fetch(apiUrl);
        if (!response.ok)
          throw new Error(`Action Items: ${response.statusText}`);
        const data = await response.json();
        setActionItems(data.data?.actionItems || []);
      } catch (err: any) {
        setError((prev) => (prev ? `${prev} | AI Failed` : "AI Failed"));
      } finally {
        setIsLoadingAI(false);
      }
    };
    fetchItems();
  }, [videoId, workspaceId, projectId]);

  // --- Fetch Decisions ---
  useEffect(() => {
    if (!videoId || !workspaceId || !projectId) return;
    setIsLoadingDecisions(true);
    // setError(null); // Keep error accumulation if desired
    const fetchItems = async () => {
      try {
        const apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/decisions`;
        const response = await fetch(apiUrl);
        if (!response.ok) {
          if (response.status === 404) {
            setDecisions([]);
            return;
          }
          throw new Error(`Decisions: ${response.statusText}`);
        }
        const data = await response.json();
        setDecisions(data.data?.decisions || []);
      } catch (err: any) {
        setError((prev) =>
          prev ? `${prev} | Decisions Failed` : "Decisions Failed"
        );
      } finally {
        setIsLoadingDecisions(false);
      }
    };
    fetchItems();
  }, [videoId, workspaceId, projectId]);

  // --- Fetch Actual Tasks ---
  useEffect(() => {
    if (!videoId || !workspaceId || !projectId) return;
    setIsLoadingActual(true);
    // setError(null); // Keep error accumulation
    const fetchItems = async () => {
      try {
        const apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/tasks`;
        const response = await fetch(apiUrl);
        if (!response.ok)
          throw new Error(`Actual Tasks: ${response.statusText}`);
        const data = await response.json();
        setActualTasks(data.data?.tasks || []);
      } catch (err: any) {
        setError((prev) =>
          prev ? `${prev} | Actual Tasks Failed` : "Actual Tasks Failed"
        );
      } finally {
        setIsLoadingActual(false);
      }
    };
    fetchItems();
  }, [videoId, workspaceId, projectId]);

  // --- Fetch Key Topics ---
  useEffect(() => {
    if (!videoId || !workspaceId || !projectId) return;
    setIsLoadingTopics(true);
    // setError(null); // Keep error accumulation
    const fetchItems = async () => {
      try {
        const apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/key-topics`;
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`Topics: ${response.statusText}`);
        const data = await response.json();
        setKeyTopicPhrases(data.data?.keyTopics || data.data?.topics || []);
      } catch (err: any) {
        console.error("[VideoMetrics] Error fetching key topics:", err);
        setError("Failed to load key topics.");
      } finally {
        setIsLoadingTopics(false);
      }
    };
    fetchItems();
  }, [videoId, workspaceId, projectId]);

  // Log the first few lines of the transcript to check format

  // --- Derived State Calculations (Memoization) ---
  const taskStats = useMemo(() => {
    // Removed console log
    return {
      totalSuggested: aiTasks.length, // Use prop length
      mergedCount: actualTasks.filter((task) => task.status === "Merged")
        .length,
      toDoCount: actualTasks.filter((task) => task.status === "ToDo").length,
      inProgressCount: actualTasks.filter(
        (task) => task.status === "InProgress"
      ).length,
      inReviewCount: actualTasks.filter((task) => task.status === "InReview")
        .length,
      doneCount: actualTasks.filter((task) => task.status === "Done").length,
    };
  }, [aiTasks, actualTasks]); // Depend on prop aiTasks

  const sentiment = useMemo(() => {
    // ... sentiment calculation logic (no changes) ...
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
    // ... icon logic (no changes) ...
    if (label === "Positive")
      return <Smile className="h-5 w-5 text-green-500" />;
    if (label === "Negative") return <Frown className="h-5 w-5 text-red-500" />;
    return <Meh className="h-5 w-5 text-yellow-500" />;
  };

  const topSpeakers = speakingTimeDistribution.slice(0, 5);

  // Removed state logging useEffect block

  if (!transcript && !isLoading) {
    // ... existing no transcript logic ...
    return (
      <div className="text-center text-muted-foreground py-8">
        No transcript available to generate insights.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards (Action Items, Decisions, Questions, Sentiment) */}
      {/* ... existing card rendering ... */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Action Items Card */}
        <Card className="bg-secondary border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Action Items
            </CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoadingAI ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold">{actionItems.length}</div>
            )}
          </CardContent>
        </Card>

        {/* Decisions Card */}
        <Card className="bg-secondary border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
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

        {/* Questions Asked Card */}
        <Card className="bg-secondary border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Questions Asked
            </CardTitle>
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoadingAI ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold">{/* Placeholder */} 37</div>
            )}
          </CardContent>
        </Card>

        {/* Sentiment Card */}
        <Card className="bg-secondary border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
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

      {/* Task Overview */}
      <Card className="bg-secondary border-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Task Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* AI Suggestions - Use taskStats.totalSuggested */}
          <div className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-purple-400" />
            <div>
              <p className="text-sm text-muted-foreground">AI Suggestions</p>
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <p className="text-lg font-semibold">
                  {taskStats.totalSuggested}
                </p> // Correctly uses derived state
              )}
            </div>
          </div>

          {/* Merged Tasks */}
          <div className="flex items-center space-x-2">
            <Merge className="h-5 w-5 text-blue-400" />
            <div>
              <p className="text-sm text-muted-foreground">Merged Tasks</p>
              {isLoadingActual ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <p className="text-lg font-semibold">{taskStats.mergedCount}</p>
              )}
            </div>
          </div>

          {/* To Do Tasks */}
          <div className="flex items-center space-x-2">
            <ListChecks className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm text-muted-foreground">To Do Tasks</p>
              {isLoadingActual ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <p className="text-lg font-semibold">{taskStats.toDoCount}</p>
              )}
            </div>
          </div>

          {/* In Progress Tasks */}
          <div className="flex items-center space-x-2">
            <CircleDot className="h-5 w-5 text-yellow-400" />
            <div>
              <p className="text-sm text-muted-foreground">In Progress Tasks</p>
              {isLoadingActual ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <p className="text-lg font-semibold">
                  {taskStats.inProgressCount}
                </p>
              )}
            </div>
          </div>

          {/* In Review Tasks */}
          <div className="flex items-center space-x-2">
            <Eye className="h-5 w-5 text-orange-400" />
            <div>
              <p className="text-sm text-muted-foreground">In Review Tasks</p>
              {isLoadingActual ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <p className="text-lg font-semibold">
                  {taskStats.inReviewCount}
                </p>
              )}
            </div>
          </div>

          {/* Done Tasks */}
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="h-5 w-5 text-green-400" />
            <div>
              <p className="text-sm text-muted-foreground">Done Tasks</p>
              {isLoadingActual ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <p className="text-lg font-semibold">{taskStats.doneCount}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Speaking Time Distribution & Key Topics */}
      {/* ... existing rendering ... */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Speaking Time */}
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

        {/* Key Topics/Phrases */}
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

      {error && (
        // ... existing error rendering ...
        <div className="text-red-500 text-sm p-3 bg-destructive/10 border border-destructive/30 rounded-md">
          Error loading some metrics: {error}
        </div>
      )}
    </div>
  );
};

export default VideoMetrics;
