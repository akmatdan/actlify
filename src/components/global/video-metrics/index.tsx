"use client";

import React from "react";
import {
  Clock,
  Users,
  CheckSquare,
  FileText,
  BarChart3,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface VideoMetricsProps {
  transcript: string | null | undefined;
  actionItemsCount: number;
  decisionCount: number;
  duration: string;
  participantCount: number;
}

const VideoMetrics: React.FC<VideoMetricsProps> = ({
  transcript,
  actionItemsCount,
  decisionCount,
  duration,
  participantCount,
}) => {
  // Calculate speaking time percentages
  const getSpeakingTime = () => {
    if (!transcript) return [];

    const speakerMap = new Map<string, number>();
    let totalLines = 0;

    transcript.split("\n").forEach((line) => {
      const match = line.match(/^\s*\[(\d{2}:\d{2})\]\s*([^:]+?):/);
      if (match) {
        const speaker = match[2].trim();
        speakerMap.set(speaker, (speakerMap.get(speaker) || 0) + 1);
        totalLines++;
      }
    });

    // Sort by speaking time (most to least)
    return Array.from(speakerMap.entries())
      .map(([name, lines]) => ({
        name,
        percentage: Math.round((lines / totalLines) * 100),
        lines,
      }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5); // Show top 5 speakers
  };

  // Extract key topics
  const getKeyTopics = () => {
    if (!transcript) return [];

    // Words to ignore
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
      "no",
      "um",
      "uh",
      "well",
      "so",
      "know",
      "going",
      "get",
      "got",
      "go",
      "really",
      "see",
      "want",
      "wanted",
      "needs",
      "need",
      "have",
      "has",
      "had",
    ]);

    // Count word occurrences
    const wordCount = new Map<string, number>();
    const content = transcript.toLowerCase();

    // Extract words from the transcript
    content.split(/\s+/).forEach((word) => {
      // Clean up the word (remove punctuation)
      const cleaned = word.replace(/[^\w]/g, "");
      if (cleaned.length > 3 && !stopWords.has(cleaned)) {
        wordCount.set(cleaned, (wordCount.get(cleaned) || 0) + 1);
      }
    });

    // Get top topics
    return Array.from(wordCount.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([word, count]) => {
        // Calculate a relative percentage for visualization
        const percentage = Math.min(100, Math.max(20, Math.round(count / 3)));
        return { word, count, percentage };
      });
  };

  const speakingTimes = getSpeakingTime();
  const keyTopics = getKeyTopics();

  return (
    <div className="space-y-6">
      {/* Meeting Summary Card */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-gray-400 text-sm">Duration</span>
          </div>
          <p className="text-xl font-bold">{duration}</p>
        </div>

        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Users className="h-4 w-4 text-green-400" />
            <span className="text-gray-400 text-sm">Participants</span>
          </div>
          <p className="text-xl font-bold">{participantCount}</p>
        </div>

        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <CheckSquare className="h-4 w-4 text-purple-400" />
            <span className="text-gray-400 text-sm">Action Items</span>
          </div>
          <p className="text-xl font-bold">{actionItemsCount}</p>
        </div>

        <div className="bg-[#141414] p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="h-4 w-4 text-yellow-400" />
            <span className="text-gray-400 text-sm">Decisions</span>
          </div>
          <p className="text-xl font-bold">{decisionCount}</p>
        </div>
      </div>

      {/* Speaking Time Card */}
      <div className="bg-[#141414] p-5 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-blue-400" />
          Speaking Time
        </h3>

        {speakingTimes.length > 0 ? (
          <div className="space-y-3">
            {speakingTimes.map((speaker, index) => (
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
          <p className="text-gray-500 text-sm">
            Speaking time data not available.
          </p>
        )}
      </div>

      {/* Key Topics Card */}
      <div className="bg-[#141414] p-5 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-yellow-400" />
          Key Topics
        </h3>

        {keyTopics.length > 0 ? (
          <div className="space-y-3">
            {keyTopics.map((topic, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300 capitalize">{topic.word}</span>
                  <span className="text-gray-400">{topic.count} mentions</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${topic.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">Topic data not available.</p>
        )}
      </div>
    </div>
  );
};

export default VideoMetrics;
