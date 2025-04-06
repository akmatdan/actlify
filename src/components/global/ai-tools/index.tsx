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
} from "lucide-react";
import { toast } from "sonner";
import Activities from "../activities";
import { useQueryData } from "@/hooks/useQueryData";
import { getPreviewVideo } from "@/actions/workspace";
import { io } from "socket.io-client";

const socket = io(
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5001"
);

type Props = {
  plan: "PRO" | "FREE";
  trial: boolean;
  videoId: string;
  author?: string;
};

interface VideoResponse {
  status: number;
  data: {
    id: string;
    title: string;
    description: string;
    transcript: string | null;
    processing: boolean;
    source: string;
    User: {
      firstname: string;
      lastname: string;
      subscription?: {
        plan: "PRO" | "FREE";
      };
    };
  };
}

const AiTools = ({ plan, trial, videoId, author = "Anonymous" }: Props) => {
  const [activeTab, setActiveTab] = useState("Insights");
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Get video data including transcript
  const {
    data: videoData,
    isLoading,
    refetch,
  } = useQueryData(["preview-video", videoId], () =>
    getPreviewVideo(videoId)
  ) as {
    data: VideoResponse | undefined;
    isLoading: boolean;
    refetch: () => void;
  };

  // Debug log to check what data we're receiving
  useEffect(() => {
    console.log("Video Data:", videoData);
  }, [videoData]);

  useEffect(() => {
    // Listen for video updates
    socket.on("video-updated", (data) => {
      console.log("Video updated:", data);
      if (data.videoId === videoId) {
        refetch();
        setIsRegenerating(false);
      }
    });

    // Listen for errors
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

  const regenerateTranscript = async () => {
    if (!videoData?.data?.source) {
      toast.error("Video source not found");
      return;
    }

    setIsRegenerating(true);
    try {
      // Extract filename from source URL
      const filename = videoData.data.source.split("/").pop();
      if (!filename) {
        throw new Error("Invalid video source");
      }

      socket.emit("process-video", {
        userId: videoData.data.User?.firstname || "anonymous",
        filename,
      });

      toast.info("Regenerating transcript...");
    } catch (error) {
      console.error("Error regenerating transcript:", error);
      toast.error("Failed to regenerate transcript");
      setIsRegenerating(false);
    }
  };

  const transcript = videoData?.data?.transcript || null;
  const isProcessing = videoData?.data?.processing ?? false;

  // Function to handle timestamp click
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

  return (
    <div className="bg-[#1D1D1D] rounded-xl">
      <div className="flex flex-col gap-y-4 p-5">
        <div className="flex items-center justify-between">
          <div>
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
          {plan === "FREE" && !trial && (
            <button
              onClick={() => (window.location.href = "/dashboard/billing")}
              className="bg-white hover:bg-gray-100 text-black px-6 py-2 rounded-lg font-medium"
            >
              Upgrade
            </button>
          )}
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
          >
            Transcript
          </button>
          <button
            onClick={() => setActiveTab("Activity")}
            className={`font-medium ${
              activeTab === "Activity" ? "text-white" : "text-[#707070]"
            }`}
          >
            Activity
          </button>
        </div>

        {activeTab === "Insights" && (
          <div className="border-[1px] rounded-xl p-4 gap-4 flex flex-col bg-[#1b0f1b7f]">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-[#a22fe0]">
                Video Insights
              </h2>
              <StarsIcon color="#a22fe0" fill="#a22fe0" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Engagement Score */}
              <div className="bg-[#2b2b2b] p-4 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-[#a22fe0]" />
                    <h3 className="text-md font-medium">Engagement Score</h3>
                  </div>
                  <span className="text-2xl font-bold text-[#a22fe0]">87%</span>
                </div>
                <div className="w-full bg-[#3d3d3d] rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                    style={{ width: "87%" }}
                  ></div>
                </div>
                <p className="text-[#BDBDBD] text-sm mt-2">
                  High viewer retention and interaction predicted
                </p>
              </div>

              {/* Content Quality */}
              <div className="bg-[#2b2b2b] p-4 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-[#a22fe0]" />
                    <h3 className="text-md font-medium">Content Quality</h3>
                  </div>
                  <span className="text-2xl font-bold text-[#a22fe0]">A+</span>
                </div>
                <div className="flex gap-2 mt-2">
                  <span className="bg-[#3d3d3d] text-xs px-2 py-1 rounded text-[#BDBDBD]">
                    Clear Audio
                  </span>
                  <span className="bg-[#3d3d3d] text-xs px-2 py-1 rounded text-[#BDBDBD]">
                    Good Pacing
                  </span>
                  <span className="bg-[#3d3d3d] text-xs px-2 py-1 rounded text-[#BDBDBD]">
                    HD Quality
                  </span>
                </div>
              </div>

              {/* Key Topics */}
              <div className="bg-[#2b2b2b] p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-5 h-5 text-[#a22fe0]" />
                  <h3 className="text-md font-medium">Key Topics</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#3d3d3d] text-sm px-3 py-1 rounded-full text-[#BDBDBD]">
                    Technology
                  </span>
                  <span className="bg-[#3d3d3d] text-sm px-3 py-1 rounded-full text-[#BDBDBD]">
                    Innovation
                  </span>
                  <span className="bg-[#3d3d3d] text-sm px-3 py-1 rounded-full text-[#BDBDBD]">
                    AI Tools
                  </span>
                  <span className="bg-[#3d3d3d] text-sm px-3 py-1 rounded-full text-[#BDBDBD]">
                    Development
                  </span>
                </div>
              </div>

              {/* Sentiment Analysis */}
              <div className="bg-[#2b2b2b] p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <FileTextIcon className="w-5 h-5 text-[#a22fe0]" />
                  <h3 className="text-md font-medium">Sentiment Analysis</h3>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[#BDBDBD] text-sm">Positive</span>
                    <div className="w-24 bg-[#3d3d3d] rounded-full h-1.5">
                      <div
                        className="bg-green-500 h-1.5 rounded-full"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[#BDBDBD] text-sm">Neutral</span>
                    <div className="w-24 bg-[#3d3d3d] rounded-full h-1.5">
                      <div
                        className="bg-yellow-500 h-1.5 rounded-full"
                        style={{ width: "20%" }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[#BDBDBD] text-sm">Negative</span>
                    <div className="w-24 bg-[#3d3d3d] rounded-full h-1.5">
                      <div
                        className="bg-red-500 h-1.5 rounded-full"
                        style={{ width: "5%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Duration Analysis */}
              <div className="bg-[#2b2b2b] p-4 rounded-lg col-span-2">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-[#a22fe0]" />
                    <h3 className="text-md font-medium">Duration Analysis</h3>
                  </div>
                  <span className="text-[#BDBDBD] text-sm">Total: 15:30</span>
                </div>
                <div className="w-full h-8 bg-[#3d3d3d] rounded-lg overflow-hidden flex">
                  <div
                    className="bg-purple-600 h-full"
                    style={{ width: "40%" }}
                  ></div>
                  <div
                    className="bg-pink-600 h-full"
                    style={{ width: "35%" }}
                  ></div>
                  <div
                    className="bg-blue-600 h-full"
                    style={{ width: "25%" }}
                  ></div>
                </div>
                <div className="flex justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-purple-600"></div>
                    <span className="text-[#BDBDBD] text-xs">
                      Introduction (6:12)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-pink-600"></div>
                    <span className="text-[#BDBDBD] text-xs">
                      Main Content (5:25)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    <span className="text-[#BDBDBD] text-xs">
                      Conclusion (3:53)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Transcript" && (
          <div className="border-[1px] rounded-xl p-4 gap-4 flex flex-col bg-[#1b0f1b7f]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-[#a22fe0]">
                  Advanced Transcript
                </h2>
                <StarsIcon color="#a22fe0" fill="#a22fe0" />
              </div>
            </div>
            <div className="bg-[#2b2b2b] p-4 rounded-lg">
              {plan === "PRO" ? (
                <>
                  {isLoading || isRegenerating ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="flex flex-col items-center gap-3">
                        <Loader className="w-8 h-8" state={true} />
                        <p className="text-[#BDBDBD] text-sm">
                          {isRegenerating
                            ? "Regenerating transcript..."
                            : "Loading transcript..."}
                        </p>
                      </div>
                    </div>
                  ) : transcript ? (
                    <div className="space-y-4">
                      <div className="max-h-[400px] overflow-y-auto pr-4">
                        {transcript.split("\n").map((line, index) => {
                          // Match timestamp pattern [MM:SS]
                          const match = line.match(/^\[(\d{2}:\d{2})\]\s*(.+)/);
                          if (match) {
                            const [, timestamp, text] = match;
                            return (
                              <div
                                key={index}
                                className="flex gap-4 py-2 group hover:bg-[#3d3d3d] rounded-lg px-2 transition-all"
                              >
                                <button
                                  onClick={() =>
                                    handleTimestampClick(timestamp)
                                  }
                                  className="text-[#707070] whitespace-nowrap font-mono hover:text-white transition-colors"
                                >
                                  [{timestamp}]
                                </button>
                                <p className="text-white flex-1">
                                  {text.trim()}
                                </p>
                              </div>
                            );
                          }
                          // If no timestamp found, just display the text
                          return (
                            <p
                              key={index}
                              className="text-white py-2 px-2 hover:bg-[#3d3d3d] rounded-lg transition-all"
                            >
                              {line.trim()}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  ) : isProcessing ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="flex flex-col items-center gap-3">
                        <Loader className="w-8 h-8" state={true} />
                        <p className="text-[#BDBDBD] text-sm">
                          Generating transcript...
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 space-y-2">
                      <p className="text-[#9D9D9D] text-sm">
                        No transcript available for this video.
                      </p>
                      <button
                        onClick={regenerateTranscript}
                        disabled={isRegenerating}
                        className="text-[#a22fe0] text-sm hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Click to generate transcript
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex items-center justify-center py-8">
                  <p className="text-[#9D9D9D] text-sm">
                    Upgrade to PRO to access video transcripts.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "Activity" && (
          <div className="border-[1px] rounded-xl p-4 gap-4 flex flex-col bg-[#1b0f1b7f]">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-2xl font-bold text-[#a22fe0]">
                Activity Log
              </h2>
              <StarsIcon color="#a22fe0" fill="#a22fe0" />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#a22fe0]" />
                <p className="text-[#BDBDBD] text-sm">Video uploaded</p>
              </div>
              <Activities videoId={videoId} author={author} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiTools;
