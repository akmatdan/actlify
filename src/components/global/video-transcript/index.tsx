"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useState, useMemo, useEffect } from "react";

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

  // State to hold the final enhanced entries (after fetching both AI and Decisions)
  const [enhancedEntries, setEnhancedEntries] = useState<TranscriptEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Combined useEffect to fetch both Action Items and Decisions
  useEffect(() => {
    if (!videoId || !workspaceId || !projectId || baseEntries.length === 0) {
      setIsLoading(false); // Stop loading if no base data
      return;
    }

    setIsLoading(true);

    const fetchDataAndEnhance = async () => {
      let actionItems: any[] = [];
      let decisions: Decision[] = [];

      try {
        // Fetch Action Items
        const aiApiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/action-items`;
        const aiResponse = await fetch(aiApiUrl);
        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          actionItems = aiData.data?.actionItems || [];
        } else {
          console.error(
            `Failed to fetch action items: ${aiResponse.statusText}`
          );
          // Optionally set an error state here
        }

        // Fetch Decisions
        // *** IMPORTANT: Adjust this API URL to your actual decisions endpoint ***
        const decApiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/videos/${videoId}/decisions`;
        const decResponse = await fetch(decApiUrl);
        if (decResponse.ok) {
          const decData = await decResponse.json();
          decisions = decData.data?.decisions || [];
        } else if (decResponse.status !== 404) {
          // Ignore 404 for decisions for now
          console.error(`Failed to fetch decisions: ${decResponse.statusText}`);
          // Optionally set an error state here
        }

        // Enhance entries with fetched data
        const updatedEntries = baseEntries.map((entry) => {
          const newEntry = { ...entry, isActionItem: false, isDecision: false }; // Start fresh
          const [minutes, seconds] = entry.timestamp.split(":").map(Number);
          const entryTimeMs =
            isNaN(minutes) || isNaN(seconds)
              ? -1
              : (minutes * 60 + seconds) * 1000;

          // Tag Action Items
          const matchingAi = actionItems.find((item: any) => {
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
          if (matchingAi) {
            newEntry.isActionItem = true;
          }

          // Tag Decisions
          const matchingDec = decisions.find((item: Decision) => {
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

        setEnhancedEntries(updatedEntries);
      } catch (error) {
        console.error(
          "[VideoTranscript] Error fetching/processing data:",
          error
        );
        setEnhancedEntries([...baseEntries]); // Fallback on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchDataAndEnhance();

    // Rerun if IDs or base transcript entries change
  }, [videoId, workspaceId, projectId, baseEntries]);

  // Filter based on the final enhanced entries
  const filteredEntries = useMemo(() => {
    if (isLoading) return []; // Show nothing while loading initially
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
    // Depend on enhancedEntries now, plus search/filter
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

      {transcript ? (
        // Adjusted transcript container styles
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
      ) : (
        <p className="text-center text-muted-foreground py-8">
          No transcript available yet.
        </p>
      )}
    </div>
  );
};

export default VideoTranscript;
