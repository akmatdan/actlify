import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { client as prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI();

// Note: Renamed from /api/videos/[videoId]/tasks
// Handles GETTING or GENERATING AITasks for a specific video
export async function GET(
  request: Request,
  {
    params,
  }: { params: { workspaceId: string; projectId: string; videoId: string } } // Added workspaceId, projectId
) {
  console.log(`[/api/.../ai-tasks] GET request for videoId: ${params.videoId}`);
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Optional: Add authorization check: does user have access to workspaceId/projectId?

    const video = await prisma.video.findUnique({
      where: {
        id: params.videoId,
        // Optional: Ensure video belongs to the correct project
        // projectId: params.projectId
      },
    });

    if (!video) {
      return new NextResponse("Video not found", { status: 404 });
    }

    // Fetch existing AI tasks (using the AITask model)
    const existingAiTasks = await prisma.aITask.findMany({
      where: { videoId: params.videoId },
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        priority: true,
        estimation: true,
        status: true,
      },
    });

    if (existingAiTasks.length > 0) {
      console.log(
        `[/api/.../ai-tasks] Found ${existingAiTasks.length} existing AITasks`
      );
      // Add assignees placeholder if needed by frontend component type
      const tasksWithAssignees = existingAiTasks.map((task) => ({
        ...task,
        assignees: [{ id: "ai", name: "AI", initials: "AI" }],
      }));
      return NextResponse.json(tasksWithAssignees);
    }

    console.log(
      `[/api/.../ai-tasks] No existing AITasks found. Attempting generation...`
    );

    // Generate tasks using OpenAI if none exist
    if (!video.transcript) {
      console.log(
        `[/api/.../ai-tasks] No transcript available for video ${params.videoId}`
      );
      return new NextResponse("No transcript available to generate AI tasks", {
        status: 400,
      });
    }

    // --- OpenAI Generation Logic (copied from previous location) ---
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview", // Consider model choice
      messages: [
        {
          role: "system",
          content:
            "You are assistant... generate specific, actionable tasks... provide title, description, type/category..., priority..., status..., people assigned..., estimation...", // Keep the detailed prompt
        },
        {
          role: "user",
          content: `Based on the video transcript, generate a list of tasks...\n\nTranscript:\n${video.transcript}`,
        },
      ],
      functions: [
        {
          name: "generate_tasks",
          parameters: {
            type: "object",
            properties: {
              /* ... task properties ... */
            },
            required: ["tasks"],
          },
        },
      ],
      function_call: { name: "generate_tasks" },
    });

    const functionCall = completion.choices[0].message.function_call;
    if (!functionCall || !functionCall.arguments) {
      console.error(
        "[/api/.../ai-tasks] Failed to get function call arguments from OpenAI"
      );
      throw new Error("Failed to generate tasks from OpenAI function call");
    }

    const { tasks: generatedAiTasks } = JSON.parse(functionCall.arguments);
    console.log(
      `[/api/.../ai-tasks] OpenAI generated ${
        generatedAiTasks?.length || 0
      } raw tasks.`
    );

    if (!generatedAiTasks || generatedAiTasks.length === 0) {
      console.log("[/api/.../ai-tasks] OpenAI returned zero tasks.");
      return NextResponse.json([]); // Return empty if AI generates none
    }

    // Save generated tasks to AITask model
    const createdTasksData = generatedAiTasks.map((task: any) => ({
      videoId: params.videoId,
      title: task.title,
      description: task.description,
      type: task.type,
      priority: task.priority,
      estimation: task.estimation,
      // status: "Pending" // Default value is set by schema
    }));

    await prisma.aITask.createMany({ data: createdTasksData });
    console.log(
      `[/api/.../ai-tasks] Saved ${createdTasksData.length} new AITasks to DB.`
    );

    // Refetch tasks including the default status to return them
    const newAiTasks = await prisma.aITask.findMany({
      where: { videoId: params.videoId },
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        priority: true,
        estimation: true,
        status: true,
      },
    });

    // Add placeholder assignees
    const newTasksWithAssignees = newAiTasks.map((task) => ({
      ...task,
      assignees: [{ id: "ai", name: "AI", initials: "AI" }],
    }));
    return NextResponse.json(newTasksWithAssignees);
  } catch (error) {
    console.error("[/api/.../ai-tasks] Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
