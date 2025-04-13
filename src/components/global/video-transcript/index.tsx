"use client";

import { TabsContent } from "@/components/ui/tabs";
import React, { useCallback, useMemo, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Props = {
  transcript?: string;
  userName?: string;
  videoId: string;
};

interface SuggestedTask {
  id: string;
  text: string;
  confidence: number;
  startTime: number;
  endTime: number;
  speaker: string | null;
}

interface TranscriptEntry {
  timestamp: string;
  speaker: string;
  text: string;
  isActionItem?: boolean;
  isDecision?: boolean;
}

const VideoTranscript = ({ transcript, videoId }: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const parseTranscript = (text: string): TranscriptEntry[] => {
    if (!text) return [];

    // Parse the basic transcript entries
    const entries = text
      .split("\n")
      .map((line) => {
        const match = line.match(/^\s*\[(\d{2}:\d{2})\]\s*([^:]+?):\s*(.+)$/);
        if (match) {
          const timestamp = match[1];
          const speaker = match[2].trim();
          const textContent = match[3].trim();

          return {
            timestamp,
            speaker,
            text: textContent,
            isActionItem: false, // Will be set later
            isDecision:
              speaker.includes("Decision") ||
              textContent.includes("decide") ||
              textContent.includes("agreed"),
          };
        }
        if (line.trim()) {
          const entry: TranscriptEntry = {
            timestamp: "--:--",
            speaker: "System",
            text: line.trim(),
            isActionItem: false,
            isDecision: false,
          };
          return entry;
        }
        return null;
      })
      .filter((entry): entry is TranscriptEntry => entry !== null);

    return entries;
  };

  const transcriptEntries = useMemo(
    () => parseTranscript(transcript || ""),
    [transcript]
  );

  // Use effect to fetch and tag action items
  useEffect(() => {
    if (!videoId || !transcript) return;

    const fetchActionItems = async () => {
      try {
        const response = await fetch(`/api/videos/${videoId}/action-items`);
        if (response.ok) {
          const data = await response.json();
          const actionItems = data.data?.actionItems || [];

          // Make a copy of entries to modify
          const updatedEntries = [...transcriptEntries];

          // Tag entries that match action items content
          updatedEntries.forEach((entry) => {
            const [minutes, seconds] = entry.timestamp.split(":").map(Number);
            const entryTimeMs = (minutes * 60 + seconds) * 1000;

            // Look for matching action items
            const matchingItem = actionItems.find((item: any) => {
              // Match by text content
              const textMatch =
                entry.text.includes(item.text) ||
                (item.text && item.text.includes(entry.text));

              // Or match by timestamp if from transcript
              const timeMatch = item.startTimeMs === entryTimeMs;

              return textMatch || timeMatch;
            });

            if (matchingItem) {
              entry.isActionItem = true;
            }
          });

          // Set the updated entries - state will be used in the UI
          setEnhancedEntries(updatedEntries);
        }
      } catch (error) {
        console.error("Error fetching action items for transcript:", error);
      }
    };

    fetchActionItems();
  }, [videoId, transcript, transcriptEntries]);

  // State to hold the enhanced entries
  const [enhancedEntries, setEnhancedEntries] = useState<TranscriptEntry[]>([]);

  // Use enhancedEntries if available, fall back to transcriptEntries
  const entriesToUse = useMemo(() => {
    return enhancedEntries.length > 0 ? enhancedEntries : transcriptEntries;
  }, [enhancedEntries, transcriptEntries]);

  const filteredEntries = useMemo(() => {
    return entriesToUse.filter((entry) => {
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
  }, [entriesToUse, searchQuery, activeFilter]);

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
    <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border">
      <div className="flex gap-2 items-center sticky top-0 bg-card py-2 z-10">
        <div className="relative flex-grow">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            size={16}
          />
          <Input
            placeholder="Search transcript..."
            className="pl-10 h-9 bg-background"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button
          variant={activeFilter === "All" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveFilter("All")}
        >
          All
        </Button>
        <Button
          variant={activeFilter === "Action Items" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveFilter("Action Items")}
        >
          Action Items
        </Button>
        <Button
          variant={activeFilter === "Decisions" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveFilter("Decisions")}
        >
          Decisions
        </Button>
      </div>

      {transcript ? (
        <div className="flex flex-col gap-y-4 max-h-[500px] overflow-y-auto pr-2">
          {filteredEntries.map((entry, index) => (
            <div key={index} className="flex items-start gap-3">
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback>{getInitials(entry.speaker)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold text-sm text-foreground">
                    {entry.speaker}
                  </span>
                  <span
                    className="text-xs text-muted-foreground cursor-pointer hover:text-primary"
                    onClick={() => handleTimestampClick(entry.timestamp)}
                  >
                    {entry.timestamp}
                  </span>
                  {entry.isActionItem && (
                    <Badge
                      variant="outline"
                      className="text-orange-500 border-orange-500"
                    >
                      Action Item
                    </Badge>
                  )}
                  {entry.isDecision && (
                    <Badge
                      variant="outline"
                      className="text-blue-500 border-blue-500"
                    >
                      Decision
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{entry.text}</p>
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
      ) : (
        <p className="text-center text-muted-foreground py-8">
          No transcript available yet.
        </p>
      )}
    </div>
  );
};

export default VideoTranscript;
