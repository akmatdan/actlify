"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "sonner";
import TaskSuggestions from "@/components/global/task-suggestions";

interface AssemblyAiTask {
  id: string;
  text: string;
  confidence: number;
  startTimeMs?: number;
  startTime: number;
  endTime: number;
  timestamp?: string;
  speaker: string | null;
  fromTranscript?: boolean;
}

export default function TaskSuggestionsPage({
  params,
}: {
  params: { workspaceId: string; videoId: string };
}) {
  const [assemblyAiTasks, setAssemblyAiTasks] = useState<AssemblyAiTask[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Fetch action items from the API
  useEffect(() => {
    const fetchActionItems = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/videos/${params.videoId}/action-items`
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch action items: ${response.status}`);
        }

        const data = await response.json();

        if (data.status === 200 && data.data && data.data.actionItems) {
          // Transform API response to match our component format
          const formattedTasks: AssemblyAiTask[] = data.data.actionItems.map(
            (item: any) => ({
              id: item.id,
              text: item.text,
              confidence: item.confidence,
              startTime: item.startTime,
              endTime: item.endTime,
              speaker: item.speaker,
              fromTranscript: item.fromTranscript || false,
            })
          );

          setAssemblyAiTasks(formattedTasks);
        } else {
          // If no action items were found, log it and set empty array
          console.log("No action items found in response:", data);
          setAssemblyAiTasks([]);
        }
      } catch (err) {
        console.error("Error fetching action items:", err);
        setError("Failed to load suggested tasks. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchActionItems();
  }, [params.videoId]);

  return (
    <div className="w-full h-full bg-black text-white">
      <Toaster position="top-center" theme="dark" />

      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex flex-col p-6 border-b border-zinc-800">
          <div className="flex items-center">
            <div className="bg-purple-600 text-white px-3 py-1 rounded-md text-sm font-medium mr-3">
              PRO
            </div>
            <h1 className="text-3xl font-bold">Video Analytics</h1>
          </div>
          <p className="text-zinc-400 mt-2">
            Unlock the full potential of your content with advanced AI
            capabilities
          </p>

          {/* Tabs */}
          <div className="flex items-center space-x-8 mt-6">
            <div className="text-zinc-400 px-2 py-1">Insights</div>
            <div className="text-zinc-400 px-2 py-1">Transcript</div>
            <div className="text-zinc-100 px-4 py-1 border-2 border-zinc-100 rounded-md font-medium">
              Task Suggestions
            </div>
            <div className="text-zinc-400 px-2 py-1">Activity</div>
          </div>
        </div>

        <div className="p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-purple-500 mb-4" />
              <p className="text-zinc-400">Loading AI suggested tasks...</p>
            </div>
          ) : error ? (
            <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-md flex items-start">
              <AlertCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
              <div>
                <h3 className="font-medium text-red-400">
                  Error loading tasks
                </h3>
                <p className="text-zinc-400 mt-1">{error}</p>
                <Button
                  variant="outline"
                  className="mt-4 text-zinc-300 border-zinc-700"
                  onClick={() => router.refresh()}
                >
                  Retry
                </Button>
              </div>
            </div>
          ) : assemblyAiTasks.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-md p-8 text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-zinc-800 mb-4">
                <AlertCircle className="h-6 w-6 text-zinc-400" />
              </div>
              <h3 className="text-xl font-medium mb-2">
                No action items detected
              </h3>
              <p className="text-zinc-400 max-w-md mx-auto mb-6">
                We couldn't find any clear action items in this video. Try
                analyzing another video or checking the transcript.
              </p>
              <Button
                variant="outline"
                className="border-zinc-700 text-zinc-300"
                onClick={() => router.back()}
              >
                Go Back
              </Button>
            </div>
          ) : (
            <TaskSuggestions
              assemblyAiTasks={assemblyAiTasks}
              videoId={params.videoId}
            />
          )}
        </div>
      </div>
    </div>
  );
}
