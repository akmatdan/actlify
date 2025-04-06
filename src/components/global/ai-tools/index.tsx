import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import Loader from "../loader";
import { Bot, FileTextIcon, Pencil, StarsIcon } from "lucide-react";
import { toast } from "sonner";
import Activities from "../activities";

type Props = {
  plan: "PRO" | "FREE";
  trial: boolean;
  videoId: string;
  author?: string;
};

const AiTools = ({ plan, trial, videoId, author = "Anonymous" }: Props) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState("AI Tools");

  const generateTranscript = async () => {
    try {
      setIsGenerating(true);
      const response = await fetch(`/api/recording/${videoId}/transcribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          videoId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate transcript");
      }

      toast.success("Transcript generated successfully!");
    } catch (error) {
      toast.error("Failed to generate transcript. Please try again.");
      console.error("Transcript generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-[#1D1D1D] rounded-xl">
      <div className="flex flex-col gap-y-4 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">AI Tools</h2>
            <p className="text-[#BDBDBD]">
              Taking your video to the next step with the power of AI!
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
            onClick={() => setActiveTab("AI Tools")}
            className={`font-medium ${
              activeTab === "AI Tools" ? "text-white" : "text-[#707070]"
            }`}
          >
            AI Tools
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

        {activeTab === "AI Tools" && (
          <div className="border-[1px] rounded-xl p-4 gap-4 flex flex-col bg-[#1b0f1b7f]">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-[#a22fe0]">Opal AI</h2>
              <StarsIcon color="#a22fe0" fill="#a22fe0" />
            </div>
            <div className="flex gap-2 items-start">
              <div className="p-2 rounded-full border-[#2d2d2d] border-[2px] bg-[#2b2b2b]">
                <FileTextIcon color="#a22fe0" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-md font-medium">Transcript</h3>
                <p className="text-[#BDBDBD] text-sm">
                  Generate a transcript of your video using AI.
                </p>
              </div>
            </div>
            <div className="flex gap-2 items-start">
              <div className="p-2 rounded-full border-[#2d2d2d] border-[2px] bg-[#2b2b2b]">
                <Pencil color="#a22fe0" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-md font-medium">Summary</h3>
                <p className="text-[#BDBDBD] text-sm">
                  Generate Title and Summary for your video using AI.
                </p>
              </div>
            </div>
            <div className="flex gap-2 items-start">
              <div className="p-2 rounded-full border-[#2d2d2d] border-[2px] bg-[#2b2b2b]">
                <Bot color="#a22fe0" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-md font-medium">AI Agent</h3>
                <p className="text-[#BDBDBD] text-sm">
                  Viewers can ask questions on your video and our AI agent will
                  respond.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Transcript" && (
          <div className="border-[1px] rounded-xl p-4 gap-4 flex flex-col bg-[#1b0f1b7f]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-[#a22fe0]">
                  Transcript Preview
                </h2>
                <StarsIcon color="#a22fe0" fill="#a22fe0" />
              </div>
            </div>
            <div className="bg-[#2b2b2b] p-4 rounded-lg">
              <p className="text-[#BDBDBD] text-sm mb-2">00:00 - 01:00</p>
              <p className="text-[#9D9D9D]">
                Generate a transcript to see what was said in your video.
                Upgrade to access the full transcript and timestamps.
              </p>
              <div className="mt-4 flex justify-between items-center">
                <p className="text-[#707070] text-sm">
                  Full transcript available with Pro plan
                </p>
              </div>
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
