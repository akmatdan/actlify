"use client";

import React from "react";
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
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface VideoMetricsProps {
  transcript: string | null | undefined;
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

// Action item keywords
const actionItemKeywords = new Set([
  "action item",
  "todo",
  "follow up",
  "next step",
  "assign",
  "task",
  "responsible",
  "need to",
  "will do",
]);

// Decision keywords
const decisionKeywords = new Set([
  "decided",
  "decision",
  "agreement",
  "agreed",
  "conclude",
  "conclusion",
  "finalized",
  "approved",
  "confirmed",
]);

// Compile keyword regex for efficiency
const actionItemRegex = new RegExp(
  `\\b(${Array.from(actionItemKeywords).join("|")})\\b`,
  "gi"
);
const decisionRegex = new RegExp(
  `\\b(${Array.from(decisionKeywords).join("|")})\\b`,
  "gi"
);

const VideoMetrics: React.FC<VideoMetricsProps> = ({ transcript }) => {
  // --- Metric Calculation ---
  const calculateMetrics = React.useCallback(() => {
    if (!transcript) {
      return {
        duration: "0 min",
        participantCount: 0,
        actionItemsCount: 0,
        decisionCount: 0,
        questionCount: 0,
        sentimentScore: 0, // 0 for neutral, >0 positive, <0 negative
        sentimentLabel: "Neutral",
        sentimentIcon: Meh,
        speakingTimes: [],
        keyTopics: [],
      };
    }

    let duration = "0 min";
    let participantCount = 0;
    let actionItemsCount = 0;
    let decisionCount = 0;
    let questionCount = 0;
    let positiveScore = 0;
    let negativeScore = 0;

    const speakerMap = new Map<string, number>();
    const speakerSet = new Set<string>();
    const wordCount = new Map<string, number>();
    let totalLinesWithSpeaker = 0;
    let latestTimestampMinutes = -1; // Track the latest timestamp found

    // Stop words for topic extraction
    const stopWords = new Set([
      "a",
      "an",
      "the",
      "is",
      "are",
      "was",
      "were",
      "be",
      "been",
      "being",
      "to",
      "of",
      "and",
      "or",
      "but",
      "in",
      "on",
      "at",
      "for",
      "with",
      "about",
      "against",
      "between",
      "into",
      "through",
      "during",
      "before",
      "after",
      "above",
      "below",
      "from",
      "up",
      "down",
      "i",
      "you",
      "he",
      "she",
      "it",
      "we",
      "they",
      "what",
      "which",
      "who",
      "when",
      "where",
      "why",
      "how",
      "all",
      "any",
      "both",
      "each",
      "few",
      "more",
      "most",
      "other",
      "some",
      "such",
      "no",
      "nor",
      "not",
      "only",
      "own",
      "same",
      "so",
      "than",
      "too",
      "very",
      "just",
      "can",
      "will",
      "should",
      "now",
      "think",
      "like",
      "okay",
      "yeah",
      "yes",
      "uh",
      "um",
      "well",
      "know",
      "going",
      "get",
      "got",
      "go",
      "really",
      "see",
      "want",
      "needs",
      "need",
      "have",
      "has",
      "had",
      "do",
      "does",
      "did",
      "let's",
      "actually",
      "also",
      "make",
      "mean",
      "right",
      "thats",
      "this",
      "that",
      "these",
      "those",
      // Add more domain-specific stop words if needed
    ]);

    // --- Transcript Line-by-Line Processing ---
    const lines = transcript.split("\n");
    lines.forEach((line) => {
      const lowerLine = line.toLowerCase();
      let lineContentForAnalysis = lowerLine; // Default to full line

      // 1. Check for Speaker pattern first
      const speakerMatch = lowerLine.match(
        // Optional timestamp, capture speaker name (not just digits, not too long) before colon
        /^\\s*(?:\\[\\d{2}:\\d{2}(?:\\.\\d+)?\\]\\s*)?([^:]{1,30}?):(.*)/
      );

      if (speakerMatch && speakerMatch[1] && isNaN(parseInt(speakerMatch[1]))) {
        // Check if speaker name isn't just a number
        const speaker = speakerMatch[1].trim();
        lineContentForAnalysis = speakerMatch[2] || ""; // Use content after colon for analysis

        if (speaker && speaker.length < 30) {
          // Basic sanity check
          speakerSet.add(speaker);
          speakerMap.set(speaker, (speakerMap.get(speaker) || 0) + 1);
          totalLinesWithSpeaker++;
        }
      } else {
        // If no speaker match, use the whole line for keyword/topic analysis
        lineContentForAnalysis = lowerLine;
      }

      // 2. Process Duration - Find the latest timestamp across all lines
      const timeMatches = line.match(/\\[(\\d{2}):(\\d{2})(?:\\.\\d+)?\\]/g); // Match MM:SS or MM:SS.ms
      if (timeMatches) {
        timeMatches.forEach((ts) => {
          const match = ts.match(/\\[(\\d{2}):(\\d{2})(?:\\.\\d+)?\\]/);
          if (match) {
            const hours = parseInt(match[1]); // Assuming HH:MM if > 59, else MM:SS format
            const minutes = parseInt(match[2]);
            const currentTotalMinutes = (hours > 59 ? 0 : hours * 60) + minutes; // Handle HH:MM vs MM:SS
            if (
              !isNaN(currentTotalMinutes) &&
              currentTotalMinutes > latestTimestampMinutes
            ) {
              latestTimestampMinutes = currentTotalMinutes;
            }
          }
        });
      }

      // 3. Process Content for Keywords, Questions, Topics

      // Action Items & Decisions (using regex on relevant line content)
      if (lineContentForAnalysis.match(actionItemRegex)) {
        actionItemsCount++;
      }
      if (lineContentForAnalysis.match(decisionRegex)) {
        decisionCount++;
      }

      // Questions (check original line for '?')
      if (line.includes("?")) {
        questionCount++;
      }

      // Sentiment & Key Topics (word processing on relevant line content)
      lineContentForAnalysis.split(/\\s+/).forEach((word) => {
        // Clean: keep letters, numbers, apostrophes, hyphens. Remove leading/trailing junk.
        const cleaned = word.replace(/[^a-zA-Z0-9'-]/g, "").trim();

        // Basic check to filter out speaker-like artifacts or pure numbers
        if (
          !cleaned ||
          cleaned.length <= 2 ||
          /^\\d+$/.test(cleaned) ||
          /speaker/i.test(cleaned)
        ) {
          return;
        }

        // Sentiment Scoring
        if (positiveWords.has(cleaned)) positiveScore++;
        if (negativeWords.has(cleaned)) negativeScore++;

        // Topic Word Counting
        if (!stopWords.has(cleaned)) {
          // Check stop words *after* cleaning
          wordCount.set(cleaned, (wordCount.get(cleaned) || 0) + 1);
        }
      });
    });

    // --- Post-Processing ---

    // Format Duration based on the latest timestamp found
    if (latestTimestampMinutes >= 0) {
      if (latestTimestampMinutes < 60) {
        duration = `${latestTimestampMinutes} min`;
      } else {
        const displayHours = Math.floor(latestTimestampMinutes / 60);
        const displayMinutes = latestTimestampMinutes % 60;
        duration = `${displayHours}h ${displayMinutes}m`;
      }
    }

    participantCount = speakerSet.size;

    // Final Sentiment Calculation
    const sentimentScore = positiveScore - negativeScore;
    let sentimentLabel = "Neutral";
    let sentimentIcon = Meh;
    if (sentimentScore > 5) {
      // Threshold can be adjusted
      sentimentLabel = "Positive";
      sentimentIcon = Smile;
    } else if (sentimentScore < -5) {
      // Threshold can be adjusted
      sentimentLabel = "Negative";
      sentimentIcon = Frown;
    }

    // Speaking Time Calculation
    const speakingTimes = Array.from(speakerMap.entries())
      .map(([name, lines]) => ({
        name,
        percentage:
          totalLinesWithSpeaker > 0
            ? Math.round((lines / totalLinesWithSpeaker) * 100)
            : 0,
        lines,
      }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5); // Show top 5 speakers

    // Key Topics Calculation
    const totalWords = Array.from(wordCount.values()).reduce(
      (sum, count) => sum + count,
      1
    ); // Avoid division by zero
    const keyTopics = Array.from(wordCount.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7) // Show top 7 topics
      .map(([word, count]) => ({
        word,
        count,
        // More relative percentage for bar height
        percentage: Math.min(
          100,
          Math.max(10, Math.round((count / totalWords) * 500))
        ), // Adjust multiplier for scaling
      }));

    return {
      duration,
      participantCount,
      actionItemsCount,
      decisionCount,
      questionCount,
      sentimentScore,
      sentimentLabel,
      sentimentIcon,
      speakingTimes,
      keyTopics,
    };
  }, [transcript]);

  const metrics = calculateMetrics();

  // Handle case where transcript is loading or null
  if (!transcript) {
    // Optional: Render a loading state or placeholder
    return (
      <div className="text-center text-muted-foreground p-8">
        Calculating insights...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Meeting Summary Card - Updated with new metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {" "}
        {/* Adjusted grid for 6 items */}
        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <CheckSquare className="h-4 w-4 text-purple-400" />
            <span className="text-gray-400 text-sm">Action Items</span>
          </div>
          <p className="text-xl font-bold">{metrics.actionItemsCount}</p>
        </div>
        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="h-4 w-4 text-yellow-400" />
            <span className="text-gray-400 text-sm">Decisions</span>
          </div>
          <p className="text-xl font-bold">{metrics.decisionCount}</p>
        </div>
        {/* New Metric: Questions */}
        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <HelpCircle className="h-4 w-4 text-orange-400" />
            <span className="text-gray-400 text-sm">Questions Asked</span>
          </div>
          <p className="text-xl font-bold">{metrics.questionCount}</p>
        </div>
        {/* New Metric: Sentiment */}
        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <metrics.sentimentIcon
              className={`h-4 w-4 ${
                metrics.sentimentLabel === "Positive"
                  ? "text-green-400"
                  : metrics.sentimentLabel === "Negative"
                  ? "text-red-400"
                  : "text-gray-400"
              }`}
            />
            <span className="text-gray-400 text-sm">Sentiment</span>
          </div>
          <p
            className={`text-xl font-bold ${
              metrics.sentimentLabel === "Positive"
                ? "text-green-400"
                : metrics.sentimentLabel === "Negative"
                ? "text-red-400"
                : "text-gray-300"
            }`}
          >
            {metrics.sentimentLabel}
          </p>
        </div>
      </div>

      {/* Speaking Time Card (remains similar) */}
      <div className="bg-[#141414] p-5 rounded-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          {" "}
          {/* Increased mb */}
          <MessageCircle className="w-5 h-5 text-blue-400" />
          Speaking Time Distribution (Top 5)
        </h3>
        {metrics.speakingTimes.length > 0 ? (
          <div className="space-y-3">
            {metrics.speakingTimes.map((speaker, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300 truncate max-w-[70%]">
                    {speaker.name}
                  </span>
                  <span className="text-gray-400">{speaker.percentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${speaker.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            No speaker data found in transcript.
          </p>
        )}
      </div>

      {/* Key Topics Card - Updated Visualization */}
      <div className="bg-[#141414] p-5 rounded-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          {" "}
          {/* Increased mb */}
          <BarChart3 className="w-5 h-5 text-teal-400" /> {/* Changed Icon */}
          Key Topics Discussed (Top 7)
        </h3>
        {metrics.keyTopics.length > 0 ? (
          <div className="space-y-3">
            {metrics.keyTopics.map((topic, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-sm text-gray-300 w-24 truncate capitalize">
                  {topic.word}
                </span>
                <div className="flex-1 bg-gray-700 rounded-full h-3 relative">
                  <div
                    className="bg-teal-500 h-3 rounded-full" // Changed color
                    style={{ width: `${topic.percentage}%` }}
                  />
                  {/* Optional: Display count inside or next to bar if space allows */}
                  {/* <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-white font-medium">{topic.count}</span> */}
                </div>
                <span className="text-xs text-gray-500 w-8 text-right">
                  {topic.count}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            Not enough data to determine key topics.
          </p>
        )}
      </div>
    </div>
  );
};

export default VideoMetrics;
