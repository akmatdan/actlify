import { client } from "@/lib/prisma";
import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    // --- Log the entire parsed body ---
    console.log("[API /transcribe] Parsed request body:", JSON.stringify(body));
    // --- Check the type ---
    console.log(
      "[API /transcribe] Type of body.transcript:",
      typeof body.transcript
    );
    // --- End logging ---
    const clerkId = params.id;

    // 1. Find the user by Clerk ID to get the database UUID
    const user = await client.user.findUnique({
      where: {
        clerkid: clerkId,
      },
      select: {
        id: true,
      },
    });

    if (!user) {
      console.error(`🔴 User not found for Clerk ID: ${clerkId}`);
      return NextResponse.json({ status: 404, error: "User not found" });
    }

    const databaseUserId = user.id;

    // Parse the content string as JSON since it comes as a stringified JSON from GPT
    const content = JSON.parse(body.content);

    // --- Add logging before update ---
    console.log("[API /transcribe] Attempting to update video:", {
      videoId: body.videoId,
      userId: databaseUserId,
      title: content.title,
      description: content.summary,
      transcriptExists: !!body.transcript,
      transcriptLength: body.transcript?.length ?? 0,
      // Avoid logging the full transcript unless necessary for debugging
      // transcriptSample: body.transcript?.substring(0, 50) + '...'
    });
    // --- End logging ---

    // 2. Update the video using the database user ID
    const transcribed = await client.video.update({
      where: {
        id: body.videoId,
        userId: databaseUserId,
      },
      data: {
        title: content.title,
        description: content.summary,
        transcript: body.transcript,
      },
    });

    if (transcribed) {
      console.log("🟢 Transcribed successfully");

      // Only attempt to update knowledge base if the API URL is configured
      if (process.env.VOICEFLOW_KNOWLEDGE_BASE_API) {
        const options = {
          method: "POST",
          url: process.env.VOICEFLOW_KNOWLEDGE_BASE_API,
          headers: {
            accept: "application/json",
            "content-type": "application/json",
            Authorization: process.env.VOICEFLOW_API_KEY,
          },
          data: {
            data: {
              schema: {
                searchableFields: ["title", "transcript"],
                metadataFields: ["title", "transcript"],
              },
              name: content.title,
              items: [
                {
                  title: content.title,
                  transcript: body.transcript,
                },
              ],
            },
          },
        };

        try {
          const updateKB = await axios.request(options);
          console.log("Knowledge base updated:", updateKB.data);
        } catch (error) {
          console.error("Failed to update knowledge base:", error);
          // Continue execution even if knowledge base update fails
        }
      }

      return NextResponse.json({
        status: 200,
        data: {
          title: content.title,
          summary: content.summary,
        },
      });
    }

    console.log("🔴 Transcription update failed");
    return NextResponse.json({
      status: 400,
      error: "Failed to update video data",
    });
  } catch (error) {
    console.error("Error in transcription:", error);
    return NextResponse.json({
      status: 500,
      error: error instanceof Error ? error.message : "Internal server error",
    });
  }
}
