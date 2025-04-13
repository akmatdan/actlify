import { useState } from "react";

interface AIServiceResponse {
  transcription?: string;
  title?: string;
  description?: string;
  processing?: boolean;
  error?: string;
}

export const useAIService = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateTranscription = async (
    videoId: string,
    userId: string
  ): Promise<AIServiceResponse | null> => {
    setIsLoading(true);
    setError(null);

    try {
      console.log("Calling transcribe API for video:", videoId);
      const response = await fetch(`/api/videos/${videoId}/transcribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      const data = await response.json();
      console.log("Transcribe API response:", data);

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate transcription");
      }

      // Validate and format the response data
      const formattedData: AIServiceResponse = {
        transcription: data.transcription || null,
        title: data.title || null,
        description: data.description || null,
        processing: false,
      };

      // Format the transcription if it exists
      if (formattedData.transcription) {
        formattedData.transcription = formattedData.transcription
          .split("\n")
          .map((line) => {
            // Try to parse existing timestamp format
            const timestampMatch = line.match(/^\[?(\d{1,2}:\d{2})\]?\s*(.*)/);
            if (timestampMatch) {
              const [, timestamp, text] = timestampMatch;
              return `[${timestamp}] ${text.trim()}`;
            }
            return line.trim();
          })
          .filter((line) => line) // Remove empty lines
          .join("\n");

        console.log("Formatted transcription:", formattedData.transcription);
      } else {
        console.warn("No transcription data in response:", data);
      }

      return formattedData;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to generate transcription";
      console.error("Transcription error:", errorMessage);
      setError(errorMessage);
      return {
        error: errorMessage,
        processing: false,
      };
    } finally {
      setIsLoading(false);
    }
  };

  const updateVideoWithAI = async (
    videoId: string,
    userId: string,
    data: Partial<AIServiceResponse>
  ): Promise<AIServiceResponse | null> => {
    setIsLoading(true);
    setError(null);

    try {
      console.log("Updating video with AI data:", { videoId, data });
      const response = await fetch(`/api/videos/${videoId}/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ userId, ...data }),
      });

      const result = await response.json();
      console.log("Update API response:", result);

      if (!response.ok) {
        throw new Error(result.error || "Failed to update video");
      }

      return result;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update video";
      console.error("Update error:", errorMessage);
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    generateTranscription,
    updateVideoWithAI,
  };
};
