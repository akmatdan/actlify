import { client } from "@/lib/prisma";
import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { id } = params;

    // Parse the content string as JSON since it comes as a stringified JSON from GPT
    const content = JSON.parse(body.content);

    const transcribed = await client.video.update({
      where: {
        userId: id,
        source: body.filename,
      },
      data: {
        title: content.title,
        description: content.summary,
        summary: body.transcription, // Changed from body.transcript to body.transcription to match server data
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
                  transcript: body.transcription,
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
