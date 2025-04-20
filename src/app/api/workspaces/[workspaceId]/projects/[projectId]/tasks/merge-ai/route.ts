import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";
import { AITask } from "@prisma/client";

interface TaskData {
  title: string;
  description: string;
  status: string;
  priority: string;
  estimation: string | null;
  type: string;
  userId: string;
  projectId: string;
  fromSuggestion: boolean;
  order: number;
}

export async function POST(
  request: Request,
  { params }: { params: { workspaceId: string; projectId: string } }
) {
  try {
    const { userId: clerkId } = await auth();
    const body = await request.json();
    const { aiTaskIds } = body;
    const { projectId } = params;

    if (!clerkId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!Array.isArray(aiTaskIds) || aiTaskIds.length === 0) {
      return NextResponse.json(
        { message: "aiTaskIds must be a non-empty array." },
        { status: 400 }
      );
    }

    // Fetch user's database ID
    const user = await client.user.findUnique({
      where: { clerkid: clerkId },
      select: { id: true },
    });

    if (!user) {
      console.error(`[Merge API] User not found for Clerk ID: ${clerkId}`);
      return new NextResponse("User not found", { status: 404 });
    }
    const databaseUserId = user.id;

    // Get the current maximum order value for tasks in this project
    const maxOrderTask = await client.task.findFirst({
      where: { projectId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    let nextOrder = (maxOrderTask?.order || 0) + 1000;

    // Fetch the selected AI Task details
    const aiTasksToMerge = await client.aITask.findMany({
      where: {
        id: {
          in: aiTaskIds,
        },
      },
    });

    if (aiTasksToMerge.length === 0) {
      return NextResponse.json(
        { message: "No valid AI tasks found for the given IDs." },
        { status: 404 }
      );
    }

    // Prepare data for creating new main Tasks with proper order
    const newTasksData = aiTasksToMerge.map((aiTask: AITask) => {
      const taskOrder = nextOrder;
      nextOrder += 1000; // Increment order for next task
      return {
        title: aiTask.title,
        description: aiTask.description,
        status: "To Do",
        priority: aiTask.priority,
        estimation: aiTask.estimation,
        type: aiTask.type,
        userId: databaseUserId,
        projectId: projectId,
        fromSuggestion: true,
        order: taskOrder, // Add order field
      };
    });

    // Create new Tasks and Update AITask status in a transaction
    const transactionResult = await client.$transaction(async (tx) => {
      // Create tasks with order
      const createdTasks = await Promise.all(
        newTasksData.map((taskData: TaskData) =>
          tx.task.create({
            data: taskData,
          })
        )
      );

      // Update AI Tasks to Merged status
      await tx.aITask.updateMany({
        where: {
          id: {
            in: aiTaskIds,
          },
        },
        data: {
          status: "Merged",
        },
      });

      return { createdTasks };
    });

    return NextResponse.json({
      message: `Successfully merged ${transactionResult.createdTasks.length} tasks.`,
      createdTasks: transactionResult.createdTasks,
    });
  } catch (error) {
    console.error("[Merge API] Error merging AI tasks:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
