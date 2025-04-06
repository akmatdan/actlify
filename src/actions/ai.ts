import { VideoProps } from "@/types/index.type";

export interface AIServiceResponse {
  status: "success" | "error";
  data?: {
    transcription?: string;
    title?: string;
    description?: string;
    processing?: boolean;
  };
  error?: string;
}

export const aiService = {
  async generateTranscription(
    videoId: string,
    userId: string
  ): Promise<AIServiceResponse> {
    try {
      const response = await fetch(
        `/api/recording/${userId}/transcript/${videoId}`
      );
      const data = await response.json();

      if (response.ok) {
        return {
          status: "success",
          data: {
            transcription: data.transcription,
            title: data.title,
            description: data.description,
            processing: data.processing,
          },
        };
      }

      return {
        status: "error",
        error: data.message || "Failed to generate transcription",
      };
    } catch (error) {
      return {
        status: "error",
        error: "Error generating transcription",
      };
    }
  },

  async updateVideoWithAI(
    videoId: string,
    userId: string,
    data: Partial<VideoProps>
  ): Promise<AIServiceResponse> {
    try {
      const response = await fetch(`/api/recording/${userId}/transcribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          videoId,
          ...data,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        return {
          status: "success",
          data: {
            transcription: result.transcription,
            title: result.title,
            description: result.description,
            processing: result.processing,
          },
        };
      }

      return {
        status: "error",
        error: result.message || "Failed to update video with AI content",
      };
    } catch (error) {
      return {
        status: "error",
        error: "Error updating video with AI content",
      };
    }
  },

  async getVideoStatus(
    videoId: string,
    userId: string
  ): Promise<AIServiceResponse> {
    try {
      const response = await fetch(
        `/api/recording/${userId}/status/${videoId}`
      );
      const data = await response.json();

      if (response.ok) {
        return {
          status: "success",
          data: {
            transcription: data.transcription,
            title: data.title,
            description: data.description,
            processing: data.processing,
          },
        };
      }

      return {
        status: "error",
        error: data.message || "Failed to get video status",
      };
    } catch (error) {
      return {
        status: "error",
        error: "Error getting video status",
      };
    }
  },
};
