import { useState, useEffect } from "react";
import { useAIService } from "./useAIService";

interface VideoAnalyticsData {
  transcription: string | null;
  title: string | null;
  description: string | null;
  processing: boolean;
}

interface VideoStatus {
  status: "processing" | "completed" | "failed";
  data?: VideoAnalyticsData;
  error?: string;
}

interface AIServiceResponse {
  transcription?: string;
  title?: string;
  description?: string;
  processing?: boolean;
  error?: string;
}

export const useVideoAnalytics = (videoId: string, userId: string) => {
  const [analyticsData, setAnalyticsData] = useState<VideoAnalyticsData>({
    transcription: null,
    title: null,
    description: null,
    processing: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { generateTranscription } = useAIService();

  const fetchVideoStatus = async () => {
    try {
      console.log("Fetching video status for:", videoId);
      const response = await fetch(`/api/videos/${videoId}/status`, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      console.log("Video status response:", data);

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch video status");
      }

      // Ensure we have the correct data structure
      if (data.data) {
        const newData = {
          transcription: data.data.transcription || null,
          title: data.data.title || null,
          description: data.data.description || null,
          processing: data.data.processing ?? false,
        };
        console.log("Setting analytics data:", newData);
        setAnalyticsData(newData);
      }

      return data.status;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch video status";
      console.error("Error fetching video status:", errorMessage);
      setError(errorMessage);
      return "failed";
    }
  };

  const regenerateTranscription = async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log("Regenerating transcription for:", videoId);
      const result = await generateTranscription(videoId, userId);
      console.log("Transcription result:", result);

      if (!result) {
        throw new Error("Failed to generate transcription");
      }

      if (result.error) {
        throw new Error(result.error);
      }

      // Update all analytics data with the new result
      const newData = {
        ...analyticsData,
        transcription: result.transcription || null,
        title: result.title || analyticsData.title,
        description: result.description || analyticsData.description,
        processing: false,
      };

      console.log("Updating analytics data:", newData);
      setAnalyticsData(newData);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to regenerate transcription";
      console.error("Error regenerating transcription:", errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let pollingInterval: NodeJS.Timeout;
    let isPolling = false;
    let retryCount = 0;
    const MAX_RETRIES = 3;

    const startPolling = async () => {
      if (isPolling) return;
      isPolling = true;

      try {
        const status = await fetchVideoStatus();
        setIsLoading(false);

        if (status === "processing") {
          pollingInterval = setInterval(async () => {
            const newStatus = await fetchVideoStatus();
            if (newStatus === "failed" && retryCount < MAX_RETRIES) {
              retryCount++;
              console.log(`Retry attempt ${retryCount} of ${MAX_RETRIES}`);
            } else if (
              newStatus !== "processing" ||
              retryCount >= MAX_RETRIES
            ) {
              clearInterval(pollingInterval);
              isPolling = false;
            }
          }, 5000);
        } else {
          isPolling = false;
        }
      } catch (error) {
        console.error("Polling error:", error);
        isPolling = false;
      }
    };

    startPolling();

    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
      isPolling = false;
    };
  }, [videoId]);

  return {
    analyticsData,
    isLoading,
    error,
    regenerateTranscription,
  };
};
