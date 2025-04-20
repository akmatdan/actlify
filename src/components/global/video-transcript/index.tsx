"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type Props = {
  transcript?: string;
  videoId: string;
  workspaceId: string;
  projectId: string;
};

interface TranscriptEntry {
  timestamp: string;
  speaker: string;
  text: string;
  isActionItem?: boolean;
  isDecision?: boolean;
}

// Define Decision type (should match API response)
interface Decision {
  id: string;
  text: string;
  startTimeMs?: number | null;
  // other properties...
}

// Reuse response types from VideoMetrics if possible, or redefine here
interface ActionItemResponse {
  data?: {
    actionItems: { id: string; text: string; startTimeMs?: number | null }[];
  };
}
interface DecisionResponse {
  data?: { decisions: Decision[] };
}

const VideoTranscript = ({
  transcript,
  videoId,
  workspaceId,
  projectId,
}: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // Parse only basic structure initially
  const parseTranscript = (text: string): TranscriptEntry[] => {
    if (!text) return [];
    return (
      text
        .split("\n")
        .map((line) => {
          const match = line.match(/^\s*\[(\d{2}:\d{2})\]\s*([^:]+?):\s*(.+)$/);
          if (match) {
            return {
              timestamp: match[1],
              speaker: match[2].trim(),
              text: match[3].trim(),
              isActionItem: false, // Reset flags
              isDecision: false, // Reset flags
            } as TranscriptEntry; // Cast to TranscriptEntry here
          }
          if (line.trim()) {
            return {
              timestamp: "--:--",
              speaker: "System",
              text: line.trim(),
              isActionItem: false,
              isDecision: false,
            } as TranscriptEntry; // Cast to TranscriptEntry here
          }
          return null;
        })
        // Use a more robust type guard for filtering nulls
        .filter((entry): entry is TranscriptEntry => entry !== null)
    );
  };

  // Memoize the basic parsed entries
  const baseEntries = useMemo(
    () => parseTranscript(transcript || ""),
    [transcript]
  );

  // Fetch data using useQuery
  const enabled = !!videoId && !!workspaceId && !!projectId;

  // Fetch Action Items (Reuse query key from VideoMetrics)
  const fetchActionItems = async () => {
    const { data } = await axios.get<ActionItemResponse>(
      `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/action-items`
    );
    return data?.data?.actionItems || [];
  };
  const { data: actionItems = [], isLoading: isLoadingAI } = useQuery<
    { id: string; text: string; startTimeMs?: number | null }[],
    Error
  >({
    queryKey: ["actionItems", videoId, workspaceId, projectId],
    queryFn: fetchActionItems,
    enabled,
    staleTime: 5 * 60 * 1000, // Use same staleTime as VideoMetrics
  });

  // Fetch Decisions (Reuse query key from VideoMetrics)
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
  const { data: decisions = [], isLoading: isLoadingDecisions } = useQuery<
    Decision[],
    Error
  >({
    queryKey: ["decisions", videoId, workspaceId, projectId],
    queryFn: fetchDecisions,
    enabled,
    staleTime: 5 * 60 * 1000, // Use same staleTime as VideoMetrics
  });

  const isLoading = isLoadingAI || isLoadingDecisions;

  // Enhance entries based on query results - This now becomes a useMemo calculation
  const enhancedEntries = useMemo(() => {
    if (isLoading || baseEntries.length === 0) {
      return []; // Return empty while loading or if no base transcript
    }
    // Enhance entries with fetched data
    return baseEntries.map((entry) => {
      const newEntry = { ...entry, isActionItem: false, isDecision: false };
      const [minutes, seconds] = entry.timestamp.split(":").map(Number);
      const entryTimeMs =
        isNaN(minutes) || isNaN(seconds) ? -1 : (minutes * 60 + seconds) * 1000;

      // Tag Action Items
      const matchingAi = actionItems?.find(
        (item: { id: string; text: string; startTimeMs?: number | null }) => {
          const textMatch =
            item.text &&
            entry.text &&
            (entry.text.toLowerCase().includes(item.text.toLowerCase()) ||
              item.text.toLowerCase().includes(entry.text.toLowerCase()));
          const timeMatch =
            entryTimeMs >= 0 &&
            item.startTimeMs != null &&
            item.startTimeMs === entryTimeMs;
          return textMatch || timeMatch;
        }
      );
      if (matchingAi) {
        newEntry.isActionItem = true;
      }

      // Tag Decisions
      const matchingDec = decisions?.find((item) => {
        const textMatch =
          item.text &&
          entry.text &&
          (entry.text.toLowerCase().includes(item.text.toLowerCase()) ||
            item.text.toLowerCase().includes(entry.text.toLowerCase()));
        const timeMatch =
          entryTimeMs >= 0 &&
          item.startTimeMs != null &&
          item.startTimeMs === entryTimeMs;
        return textMatch || timeMatch;
      });
      if (matchingDec) {
        newEntry.isDecision = true;
      }
      return newEntry;
    });

    // Depend on query results and base entries
  }, [baseEntries, actionItems, decisions, isLoading]);

  // Filter based on the enhanced entries (logic remains similar)
  const filteredEntries = useMemo(() => {
    if (isLoading) return []; // Show nothing while loading
    return enhancedEntries.filter((entry) => {
      const searchMatch =
        entry.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.text.toLowerCase().includes(searchQuery.toLowerCase());

      if (!searchMatch) return false;

      switch (activeFilter) {
        case "Action Items":
          return entry.isActionItem;
        case "Decisions":
          return entry.isDecision;
        case "All":
        default:
          return true;
      }
    });
  }, [enhancedEntries, searchQuery, activeFilter, isLoading]);

  const handleTimestampClick = (timestamp: string) => {
    if (timestamp === "--:--") return;
    const [minutes, seconds] = timestamp.split(":").map(Number);
    const timeInSeconds = minutes * 60 + seconds;
    const videoElement = document.querySelector("video");
    if (videoElement) {
      videoElement.currentTime = timeInSeconds;
      videoElement.play();
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-neutral-900 rounded-lg border border-neutral-800">
      {/* Toolbar - Adjusted styles to match screenshot */}
      <div className="flex gap-3 items-center sticky top-0 bg-neutral-900 py-2 z-10 border-b border-neutral-800 -mx-4 px-4 mb-2">
        <div className="relative flex-grow">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500"
            size={18}
          />
          <Input
            placeholder="Search transcript..."
            className="pl-10 h-9 bg-neutral-800 border-neutral-700 rounded-md focus-visible:ring-1 focus-visible:ring-blue-600 focus-visible:ring-offset-0"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {/* Filter buttons - Adjusted styles */}
        <div className="flex items-center gap-1 bg-neutral-800 p-0.5 rounded-md border border-neutral-700">
          <Button
            variant={activeFilter === "All" ? "secondary" : "ghost"}
            size="sm"
            className={`h-7 px-3 text-xs ${
              activeFilter === "All"
                ? "bg-neutral-600 text-white"
                : "text-neutral-400 hover:bg-neutral-700/50 hover:text-neutral-200"
            }`}
            onClick={() => setActiveFilter("All")}
          >
            All
          </Button>
          <Button
            variant={activeFilter === "Action Items" ? "secondary" : "ghost"}
            size="sm"
            className={`h-7 px-3 text-xs ${
              activeFilter === "Action Items"
                ? "bg-neutral-600 text-white"
                : "text-neutral-400 hover:bg-neutral-700/50 hover:text-neutral-200"
            }`}
            onClick={() => setActiveFilter("Action Items")}
          >
            Action Items
          </Button>
          <Button
            variant={activeFilter === "Decisions" ? "secondary" : "ghost"}
            size="sm"
            className={`h-7 px-3 text-xs ${
              activeFilter === "Decisions"
                ? "bg-neutral-600 text-white"
                : "text-neutral-400 hover:bg-neutral-700/50 hover:text-neutral-200"
            }`}
            onClick={() => setActiveFilter("Decisions")}
          >
            Decisions
          </Button>
        </div>
      </div>

      {/* Show loading indicator */}
      {isLoading && (
        <div className="text-center text-muted-foreground py-8">
          Loading transcript details...
        </div>
      )}

      {!isLoading && transcript && (
        <div className="flex flex-col gap-y-5 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent">
          {filteredEntries.map((entry, index) => (
            <div key={index} className="flex items-start gap-3">
              <Avatar className="h-8 w-8 flex-shrink-0 mt-0.5">
                {/* Darker fallback */}
                <AvatarFallback className="bg-neutral-700 text-neutral-300 text-xs font-medium">
                  {getInitials(entry.speaker)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold text-sm text-neutral-100">
                    {entry.speaker}
                  </span>
                  <span
                    className="text-xs text-neutral-500 cursor-pointer hover:text-primary"
                    onClick={() => handleTimestampClick(entry.timestamp)}
                  >
                    {entry.timestamp}
                  </span>
                  {/* Badge styling adjustments */}
                  {entry.isActionItem && (
                    <Badge
                      variant="outline"
                      className="text-orange-400 border-orange-500/40 bg-orange-900/20 px-1.5 py-0 text-[10px] font-medium"
                    >
                      Action Item
                    </Badge>
                  )}
                  {entry.isDecision && (
                    <Badge
                      variant="outline"
                      className="text-blue-400 border-blue-500/40 bg-blue-900/20 px-1.5 py-0 text-[10px] font-medium"
                    >
                      Decision
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {entry.text}
                </p>
              </div>
            </div>
          ))}
          {filteredEntries.length === 0 && searchQuery && (
            <p className="text-center text-muted-foreground py-4">
              No results found for "{searchQuery}".
            </p>
          )}
          {filteredEntries.length === 0 &&
            !searchQuery &&
            activeFilter !== "All" && (
              <p className="text-center text-muted-foreground py-4">
                No {activeFilter.toLowerCase()} found.
              </p>
            )}
        </div>
      )}

      {!isLoading && !transcript && (
        <p className="text-center text-muted-foreground py-8">
          No transcript available yet.
        </p>
      )}
    </div>
  );
};

export default VideoTranscript;
