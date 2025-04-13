import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

interface ActionItem {
  id?: string;
  text: string;
  confidence: number;
  startTime?: number;
  endTime?: number;
  speaker?: string | null;
  timestamp?: string;
  startTimeMs?: number;
  fromTranscript?: boolean;
}

export async function GET(
  req: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const videoId = params.videoId;

    if (!videoId) {
      return NextResponse.json({ status: 400, error: "Video ID is required" });
    }

    const video = await fetchVideoWithTasks(videoId);

    if (!video) {
      return NextResponse.json({ status: 404, error: "Video not found" });
    }

    const actionItemsFromTranscript = extractActionItemsFromTranscript(
      video.transcript
    );

    // Merge both sources of action items
    const allActionItems = [
      ...video.suggestedTasks,
      ...actionItemsFromTranscript,
    ];

    return NextResponse.json({
      status: 200,
      data: {
        videoId: video.id,
        actionItems: allActionItems,
      },
    });
  } catch (error) {
    console.error("Error fetching action items:", error);
    return NextResponse.json({
      status: 500,
      error: error instanceof Error ? error.message : "Internal server error",
    });
  }
}

/**
 * Fetches a video with its associated suggested tasks
 */
async function fetchVideoWithTasks(videoId: string) {
  return await (client as any).video.findUnique({
    where: {
      id: videoId,
    },
    select: {
      id: true,
      transcript: true,
      suggestedTasks: {
        select: {
          id: true,
          text: true,
          confidence: true,
          startTime: true,
          endTime: true,
          speaker: true,
        },
      },
    },
  });
}

/**
 * Extracts action items from transcript based on keywords
 */
function extractActionItemsFromTranscript(
  transcript: string | null
): ActionItem[] {
  if (!transcript) return [];

  const actionItems: ActionItem[] = [];
  const lines = transcript.split("\n");

  lines.forEach((line: string) => {
    const match = line.match(/^\s*\[(\d{2}:\d{2})\]\s*([^:]+?):\s*(.+)$/);
    if (match) {
      const timestamp = match[1];
      const speaker = match[2].trim();
      const text = match[3].trim();
      const textLower = text.toLowerCase();

      if (containsActionItemKeywords(textLower)) {
        // Convert timestamp to milliseconds for consistency
        const [minutes, seconds] = timestamp.split(":").map(Number);
        const startTimeMs = (minutes * 60 + seconds) * 1000;

        actionItems.push({
          text: text,
          timestamp,
          startTimeMs,
          speaker,
          fromTranscript: true,
          confidence: 0.85, // High confidence since it was directly mentioned
        });
      }
    }
  });

  return actionItems;
}

/**
 * Checks if text contains action item indicator keywords
 */
function containsActionItemKeywords(text: string): boolean {
  const actionKeywords = [
    "need to",
    "should ",
    "will create",
    "must ",
    "action item",
    "to do",
    "follow up",
  ];

  return actionKeywords.some((keyword) => text.includes(keyword));
}
