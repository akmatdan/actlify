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

    // Check if we already have generated tasks for this video
    const existingTasks = await prisma.aITask.findMany({
      where: { videoId: params.videoId },
    });

    if (existingTasks.length > 0) {
      return NextResponse.json(existingTasks);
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
            "You are a project manager assistant that helps break down video transcripts into actionable tasks. Generate specific, well-defined tasks based on the content discussed in the video.",
        },
        {
          role: "user",
          content: `Based on the following video transcript, generate a list of specific tasks that need to be completed. Focus on technical implementation details and concrete deliverables:\n\n${video.transcript}`,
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
                    title: { type: "string" },
                    description: { type: "string" },
                    type: { type: "string", enum: ["Dashboard", "Mobile App"] },
                    priority: {
                      type: "string",
                      enum: ["Low", "Medium", "High"],
                    },
                    estimation: { type: "string" },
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
    const createdTasks = await Promise.all(
      tasks.map(async (task: any) => {
        return prisma.aITask.create({
          data: {
            videoId: params.videoId,
            title: task.title,
            description: task.description,
            type: task.type,
            priority: task.priority,
            estimation: task.estimation,
          },
        });
      })
    );

    return NextResponse.json(createdTasks);
  } catch (error) {
    console.error("Error generating tasks:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
