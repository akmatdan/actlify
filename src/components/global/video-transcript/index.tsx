import { TabsContent } from "@/components/ui/tabs";
import React, { useCallback, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, Edit2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";

type Props = {
  transcript?: string;
  userName?: string;
  videoId: string;
};

interface TranscriptEntry {
  timestamp: string;
  speaker: string;
  text: string;
}

const VideoTranscript = ({ transcript, userName = "User", videoId }: Props) => {
  const [editingSpeaker, setEditingSpeaker] = useState<string | null>(null);
  const [newSpeakerName, setNewSpeakerName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const parseTranscript = (text: string): TranscriptEntry[] => {
    if (!text) return [];
    return text
      .split("\n")
      .map((line) => {
        const match = line.match(/^(\d{2}:\d{2}) ([^:]+): (.+)$/);
        if (match) {
          return {
            timestamp: match[1],
            speaker: match[2].trim(),
            text: match[3].trim(),
          };
        }
        return null;
      })
      .filter(Boolean) as TranscriptEntry[];
  };

  const handleSpeakerEdit = async (entry: TranscriptEntry, newName: string) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_SOCKET_URL}/api/update-speaker`,
        {
          videoId,
          timestamp: entry.timestamp,
          oldSpeaker: entry.speaker,
          newSpeaker: newName,
        }
      );

      // Refresh the page to show updated transcript
      window.location.reload();
    } catch (error) {
      console.error("Error updating speaker:", error);
    }
    setEditingSpeaker(null);
  };

  const transcriptEntries = parseTranscript(transcript || "");
  const filteredEntries = transcriptEntries.filter(
    (entry) =>
      entry.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.speaker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTimestampClick = (timestamp: string) => {
    const [minutes, seconds] = timestamp.split(":").map(Number);
    const timeInSeconds = minutes * 60 + seconds;

    const videoElement = document.querySelector("video");
    if (videoElement) {
      videoElement.currentTime = timeInSeconds;
    }
  };

  return (
    <TabsContent value="Transcript">
      <div className="flex flex-col gap-4 p-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9D9D9D]"
            size={16}
          />
          <Input
            placeholder="Search in transcript..."
            className="pl-10 bg-[#252525] border-none text-sm text-[#9D9D9D] h-9 rounded-md"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {transcript ? (
          <div className="flex flex-col">
            {filteredEntries.map((entry, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <span
                  className="text-[#707070] min-w-[50px] cursor-pointer hover:text-white"
                  onClick={() => {
                    const video = document.querySelector("video");
                    if (video) {
                      const [minutes, seconds] = entry.timestamp
                        .split(":")
                        .map(Number);
                      video.currentTime = minutes * 60 + seconds;
                      video.play();
                    }
                  }}
                >
                  {entry.timestamp}
                </span>
                <div className="flex items-center gap-2">
                  {editingSpeaker === `${entry.timestamp}-${entry.speaker}` ? (
                    <>
                      <Input
                        type="text"
                        value={newSpeakerName}
                        onChange={(e) => setNewSpeakerName(e.target.value)}
                        className="h-6 w-32 bg-[#252525] border-none text-white"
                        autoFocus
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={() => handleSpeakerEdit(entry, newSpeakerName)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={() => setEditingSpeaker(null)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </>
                  ) : (
                    <>
                      <span className="text-[#9D9D9D]">{entry.speaker}:</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={() => {
                          setEditingSpeaker(
                            `${entry.timestamp}-${entry.speaker}`
                          );
                          setNewSpeakerName(entry.speaker);
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
                <span className="text-[#9D9D9D] flex-1">{entry.text}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#9D9D9D] text-sm">
            No transcript available yet. Please generate one using the AI Tools
            tab.
          </p>
        )}
      </div>
    </TabsContent>
  );
};

export default VideoTranscript;
