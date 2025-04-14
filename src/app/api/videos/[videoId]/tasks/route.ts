import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { client as prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI();

export async function GET(
  request: Request,
  { params }: { params: { videoId: string } }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const video = await prisma.video.findUnique({
      where: { id: params.videoId },
    });

    if (!video) {
      return new NextResponse("Video not found", { status: 404 });
    }

    // Fetch existing tasks, including the new status field
    const existingTasks = await prisma.aITask.findMany({
      where: { videoId: params.videoId },
      // Explicitly select needed fields, including status
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        priority: true,
        estimation: true,
        status: true, // Ensure status is selected
        // Add other fields if needed by the frontend task card
      },
    });

    if (existingTasks.length > 0) {
      // Add assignees placeholder if needed by frontend component type
      const tasksWithAssignees = existingTasks.map((task) => ({
        ...task,
        assignees: [{ id: "ai", name: "AI", initials: "AI" }],
      }));
      return NextResponse.json(tasksWithAssignees);
    }

    // Generate tasks using OpenAI
    if (!video.transcript) {
      return new NextResponse("No transcript available", { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content:
            "You are assistant. Analyze the video transcript and generate specific, actionable tasks. For each task, provide a title, description, a relevant type/category (e.g., Planning, Development, Bug Fix, Meeting, Documentation, Research, Talking, etc.), a priority (Low, Medium, High), status (To Do, In Progress, Done), people assigned to the task (e.g., John Doe, Jane Smith, etc.), and a time estimation (e.g., 30 minutes, 2 hours, 1 day, 3 days, 1 week, 2 weeks, 1 month, etc.).",
        },
        {
          role: "user",
          content: `Based on the video transcript, generate a list of tasks with title, description, type, priority, status, people assigned to the task, and estimation.\n\nTranscript:\n${video.transcript}`,
        },
      ],
      functions: [
        {
          name: "generate_tasks",
          parameters: {
            type: "object",
            properties: {
              tasks: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: {
                      type: "string",
                      description: "Concise name of the task.",
                    },
                    description: {
                      type: "string",
                      description: "Detailed description of the task.",
                    },
                    type: {
                      type: "string",
                      description:
                        "Relevant category or type for the task (e.g., Planning, Development, Bug Fix, Meeting, Documentation, Research).",
                    },
                    priority: {
                      type: "string",
                      enum: ["Low", "Medium", "High"],
                      description: "Priority level of the task.",
                    },
                    estimation: {
                      type: "string",
                      description:
                        "Estimated time to complete the task (e.g., 30 minutes, 2 hours, 1 day, 3 days, 1 week).",
                    },
                  },
                  required: [
                    "title",
                    "description",
                    "type",
                    "priority",
                    "estimation",
                  ],
                },
              },
            },
            required: ["tasks"],
          },
        },
      ],
      function_call: { name: "generate_tasks" },
    });

    const functionCall = completion.choices[0].message.function_call;
    if (!functionCall || !functionCall.arguments) {
      throw new Error("Failed to generate tasks");
    }

    const { tasks } = JSON.parse(functionCall.arguments);

    // Save generated tasks to database
    const createdTasksData = tasks.map((task: any) => ({
      videoId: params.videoId,
      title: task.title,
      description: task.description,
      type: task.type,
      priority: task.priority,
      estimation: task.estimation,
      // status: "Pending" // Default value is set by schema
    }));

    await prisma.aITask.createMany({ data: createdTasksData });

    // Refetch tasks including the default status to return them
    const newTasks = await prisma.aITask.findMany({
      where: { videoId: params.videoId },
      select: {
        /* ... same select as above ... */ id: true,
        title: true,
        description: true,
        type: true,
        priority: true,
        estimation: true,
        status: true,
      },
    });

    const newTasksWithAssignees = newTasks.map((task) => ({
      ...task,
      assignees: [{ id: "ai", name: "AI", initials: "AI" }],
    }));
    return NextResponse.json(newTasksWithAssignees);
  } catch (error) {
    console.error("Error generating tasks:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
