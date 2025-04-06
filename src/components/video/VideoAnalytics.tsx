import React, { useEffect } from "react";
import { useVideoAnalytics } from "@/hooks/useVideoAnalytics";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface VideoAnalyticsProps {
  videoId: string;
  userId: string;
}

export const VideoAnalytics: React.FC<VideoAnalyticsProps> = ({
  videoId,
  userId,
}) => {
  const { analyticsData, isLoading, error, regenerateTranscription } =
    useVideoAnalytics(videoId, userId);

  useEffect(() => {
    console.log("Analytics Data:", analyticsData);
    console.log("Loading State:", isLoading);
    console.log("Error State:", error);
  }, [analyticsData, isLoading, error]);

  const renderTranscriptLine = (line: string, index: number) => {
    // Handle empty lines
    if (!line.trim()) return null;

    // Try to parse timestamp format [MM:SS]
    const timestampMatch = line.match(/^\[?(\d{1,2}:\d{2})\]?\s*(.*)/);

    if (timestampMatch) {
      const [, timestamp, text] = timestampMatch;
      return (
        <div key={index} className="flex gap-2 py-1">
          <span className="text-xs text-muted-foreground whitespace-nowrap min-w-[60px]">
            {timestamp}
          </span>
          <p className="text-sm flex-1">{text}</p>
        </div>
      );
    }

    // If no timestamp found, just render the text
    return (
      <div key={index} className="flex gap-2 py-1">
        <p className="text-sm flex-1">{line}</p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Title Section */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Video Title</h3>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating title...</span>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {analyticsData.title || "No title available"}
          </p>
        )}
      </div>

      {/* Description Section */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Description</h3>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating description...</span>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {analyticsData.description || "No description available"}
          </p>
        )}
      </div>

      {/* Transcript Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Advanced Transcript</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={regenerateTranscription}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Regenerating...
              </>
            ) : (
              "Regenerate"
            )}
          </Button>
        </div>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating transcript...</span>
          </div>
        ) : (
          <ScrollArea className="h-[400px] w-full rounded-md border p-4">
            {analyticsData.transcription ? (
              <div className="space-y-1">
                {analyticsData.transcription
                  .split("\n")
                  .map((line, index) => renderTranscriptLine(line, index))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <p className="text-sm text-muted-foreground">
                  No transcript available.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Click "Regenerate" to create one.
                </p>
              </div>
            )}
          </ScrollArea>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="rounded-md bg-destructive/10 p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Debug Info */}
      {process.env.NODE_ENV === "development" && (
        <div className="mt-8 p-4 border rounded-md">
          <h4 className="text-sm font-semibold mb-2">Debug Information</h4>
          <pre className="text-xs overflow-auto">
            {JSON.stringify(
              {
                videoId,
                userId,
                hasTranscription: Boolean(analyticsData.transcription),
                transcriptionLength: analyticsData.transcription?.length || 0,
                isLoading,
                error,
              },
              null,
              2
            )}
          </pre>
        </div>
      )}
    </div>
  );
};
