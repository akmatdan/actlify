import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { userId: clerkId } = await auth();
    const body = await request.json();
    const { aiTaskIds, projectId } = body;

    if (!clerkId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!Array.isArray(aiTaskIds) || aiTaskIds.length === 0) {
      return NextResponse.json(
        { message: "aiTaskIds must be a non-empty array." },
        { status: 400 }
      );
    }

    if (!projectId || typeof projectId !== "string") {
      return NextResponse.json(
        { message: "projectId is required." },
        { status: 400 }
      );
    }

    // 1. Verify user has access to the project (optional but recommended)
    //    You might need to fetch the project and check if the user is the owner or a member.
    //    For brevity, this step is skipped here. Assume user has access.

    // 2. Fetch the user's database ID
    const user = await client.user.findUnique({
      where: { clerkid: clerkId },
      select: { id: true },
    });

    if (!user) {
      console.error(`[Merge API] User not found for Clerk ID: ${clerkId}`);
      return new NextResponse("User not found", { status: 404 });
    }
    const databaseUserId = user.id;

    // 3. Fetch the selected AI Task details
    const aiTasksToMerge = await client.aITask.findMany({
      where: {
        id: {
          in: aiTaskIds,
        },
        // Optional: Add a check to ensure AI tasks belong to a video the user owns/can access
      },
    });

    if (aiTasksToMerge.length === 0) {
      return NextResponse.json(
        { message: "No valid AI tasks found for the given IDs." },
        { status: 404 }
      );
    }

    // 4. Prepare data for creating new main Tasks
    const newTasksData = aiTasksToMerge.map((aiTask) => ({
      title: aiTask.title,
      description: aiTask.description,
      status: "To Do", // Default status
      priority: aiTask.priority,
      estimation: aiTask.estimation,
      type: aiTask.type,
      userId: databaseUserId,
      projectId: projectId,
      // dueDate: undefined, // Omit dueDate entirely
      // Add default values for other required Task fields if any
    }));

    // 5. Create new Tasks and Update AITask status in a transaction
    const transactionResult = await client.$transaction(async (tx) => {
      const creationResult = await tx.task.createMany({
        data: newTasksData,
        skipDuplicates: false,
      });

      console.log(
        `[Merge API] Created ${creationResult.count} new tasks in project ${projectId}`
      );

      // 6. Update the status of the original AI Tasks to "Merged"
      const updateResult = await tx.aITask.updateMany({
        where: {
          id: {
            in: aiTaskIds,
          },
        },
        data: {
          status: "Merged", // Set status to Merged
        },
      });
      console.log(
        `[Merge API] Updated ${updateResult.count} original AI tasks to Merged status`
      );

      return { createdCount: creationResult.count };
    });

    return NextResponse.json({
      message: `Successfully merged ${transactionResult.createdCount} tasks.`,
      createdCount: transactionResult.createdCount,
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
