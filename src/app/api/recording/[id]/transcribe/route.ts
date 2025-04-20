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
        // Select subscription and usage to check plan and increment
        subscription: {
          select: { plan: true },
        },
        analyticsUsage: true,
      },
    });

    if (!user) {
      console.error(`🔴 User not found for Clerk ID: ${clerkId}`);
      return NextResponse.json({ status: 404, error: "User not found" });
    }

    const databaseUserId = user.id;

    // Parse the content string as JSON since it comes as a stringified JSON from GPT
    const content = JSON.parse(body.content);

    // Extract suggested tasks if they exist
    const aiSuggestedTasks = body.suggestedTasks || []; // Ensure it's an array
    // Extract key topic phrases if they exist
    const keyTopicPhrases = body.keyTopicPhrases || []; // Ensure it's an array

    // --- Add logging before update ---
    console.log("[API /transcribe] Attempting to update video:", {
      videoId: body.videoId,
      userId: databaseUserId,
      title: content.title,
      description: content.summary,
      transcriptExists: !!body.transcript,
      transcriptLength: body.transcript?.length ?? 0,
      suggestedTasksCount: aiSuggestedTasks.length,
      keyTopicPhrasesCount: keyTopicPhrases.length, // Log count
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
        // processing: false,
        keyTopicPhrases: keyTopicPhrases, // Add the phrases here
      },
    });

    // Create AiTask entries directly after video update
    if (transcribed && aiSuggestedTasks.length > 0) {
      try {
        // Validate the structure of the first task (optional but helpful for debugging)
        if (aiSuggestedTasks[0] && typeof aiSuggestedTasks[0] === "object") {
          console.log(
            "[API /transcribe] First AI Suggested Task structure:",
            JSON.stringify(aiSuggestedTasks[0])
          );
        } else {
          console.warn(
            "[API /transcribe] AI Suggested Tasks structure might be unexpected:",
            typeof aiSuggestedTasks[0]
          );
        }

        // Create AiTask entries for each AI task
        const creationResult = await client.aITask.createMany({
          data: aiSuggestedTasks.map((task: any) => ({
            videoId: body.videoId,
            title: task.title || "Untitled AI Task",
            description: task.description || "No description",
            type: task.type || "Action Item",
            priority: task.priority || "Medium",
            status: "suggested",
            estimation: task.estimation || "Not estimated",
            startTime: task.startTime,
            endTime: task.endTime,
            confidence:
              typeof task.confidence === "number" ? task.confidence : null,
          })),
          skipDuplicates: true,
        });
        console.log(
          `[API /transcribe] Created ${creationResult.count} AI tasks from suggestions.`
        );
      } catch (aiTaskError) {
        console.error(
          `[API /transcribe] Error creating AI tasks from suggestions:`,
          aiTaskError
        );
        // Log the data that caused the error
        console.error(
          "[API /transcribe] Data causing AiTask creation error:",
          JSON.stringify(aiSuggestedTasks)
        );
        // Continue execution even if this part fails
      }
    } else if (transcribed) {
      console.log("[API /transcribe] No AI Suggested Tasks found or received.");
    }

    // --- Create AssemblyAI Action Item Tasks (Now using aiTask) ---
    if (
      transcribed &&
      body.actionItems &&
      Array.isArray(body.actionItems) &&
      body.actionItems.length > 0
    ) {
      console.log(
        `[API /transcribe] Received ${body.actionItems.length} action items. Data:`,
        JSON.stringify(body.actionItems, null, 2)
      );

      // Analyze the action items structure
      console.log(
        `[API /transcribe] First action item sample:`,
        body.actionItems[0]
          ? JSON.stringify(body.actionItems[0], null, 2)
          : "No items"
      );

      try {
        const tasksToCreate = body.actionItems.map((item: any) => {
          // Log individual items with timestamps
          console.log(
            `Action item "${item.text}" start time: ${item.start}, end time: ${item.end}`
          );

          return {
            videoId: body.videoId,
            text: item.text,
            confidence: item.confidence || 0.9,
            startTime: typeof item.start === "number" ? item.start : 0,
            endTime: typeof item.end === "number" ? item.end : 0,
            speaker: item.speaker || null,
          };
        });

        console.log(
          "[API /transcribe] Mapped tasks for creation:",
          JSON.stringify(tasksToCreate, null, 2)
        );

        // Check if there are any tasks to create before calling createMany
        if (tasksToCreate.length > 0) {
          const creationResultAssembly = await client.aITask.createMany({
            data: tasksToCreate.map((item: any) => ({
              videoId: body.videoId,
              title: `Action Item: ${item.text.substring(0, 30)}${
                item.text.length > 30 ? "..." : ""
              }`,
              description: item.text,
              type: "Action Item",
              priority: "Medium",
              status: "suggested",
              estimation: "Auto-detected",
              startTime: item.startTime,
              endTime: item.endTime,
              speaker: item.speaker,
            })),
            skipDuplicates: true,
          });
          console.log(
            `[API /transcribe] aiTask createMany result for AssemblyAI items:`,
            creationResultAssembly
          );
        } else {
          console.log(
            "[API /transcribe] No AssemblyAI action items mapped to tasks."
          );
        }
      } catch (taskError) {
        console.error(
          `🔴 [API /transcribe] Error in suggestedTask.createMany for video ${body.videoId}:`,
          taskError
        );
      }
    } else if (transcribed) {
      console.log(
        `[API /transcribe] No action items found or received for video ${body.videoId}.`
      );
    }
    // --- End Create AssemblyAI Action Item Tasks ---

    if (transcribed) {
      console.log("🟢 Transcribed successfully (including task processing)");

      // --- Increment analyticsUsage for FREE users ---
      if (user.subscription?.plan === "FREE") {
        try {
          await client.user.update({
            where: { id: databaseUserId },
            data: { analyticsUsage: { increment: 1 } },
          });
          console.log(
            `[API /transcribe] Incremented analyticsUsage for FREE user ${databaseUserId}`
          );
        } catch (incrementError) {
          console.error(
            `🔴 [API /transcribe] Failed to increment analyticsUsage for user ${databaseUserId}:`,
            incrementError
          );
          // Decide if this should be a critical error or just logged
        }
      }
      // --- End Increment ---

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
