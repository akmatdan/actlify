import { NextResponse, type NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { client as prisma } from "@/lib/prisma"; // Use the exported client
import { auth } from "@clerk/nextjs/server";

// GET /api/tasks/[taskId] - Fetch a specific task
export async function GET(
  request: NextRequest,
  { params }: { params: { taskId: string } }
) {
  try {
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const taskId = params.taskId;
    if (!taskId) {
      return NextResponse.json(
        { message: "Task ID is required" },
        { status: 400 }
      );
    }

    const task = await prisma.task.findUnique({
      where: { id: taskId },
      // Removed include for non-existent 'assignees'
      // include: {
      //   User: true, // Include the assigned user if needed
      // },
    });

    if (!task) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    // TODO: Add authorization check - ensure user has access to this task
    // e.g., check if task.projectId belongs to user's workspace/projects
    // Or check if task.workspaceId matches a workspace the user is part of
    // Or check if task.userId matches session.user.id if only assignees can view

    return NextResponse.json(task);
  } catch (error) {
    console.error(`[GET /api/tasks/${params.taskId}] Error:`, error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// PATCH /api/tasks/[taskId] - Update a specific task
export async function PATCH(
  request: NextRequest,
  { params }: { params: { taskId: string } }
) {
  const taskId = params.taskId;
  console.log(`[/api/tasks/${taskId}] PATCH request received`);
  try {
    const session = await auth();
    if (!session?.userId) {
      console.log(`[/api/tasks/${taskId}] Unauthorized: No user found`);
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    console.log(`[/api/tasks/${taskId}] Authenticated user: ${session.userId}`);

    if (!taskId) {
      console.log(`[/api/tasks/${taskId}] Bad request: Missing taskId`);
      return NextResponse.json(
        { message: "Task ID is required" },
        { status: 400 }
      );
    }

    const body = await request.json();
    console.log(`[/api/tasks/${taskId}] Request body:`, body);

    // Explicitly build updateData to ensure type safety and log it
    const updateData: Partial<Prisma.TaskUpdateInput> = {};
    if ("title" in body) updateData.title = body.title;
    if ("description" in body) updateData.description = body.description;
    if ("status" in body) updateData.status = body.status;
    if ("priority" in body) updateData.priority = body.priority;
    if ("estimation" in body) updateData.estimation = body.estimation;
    if ("type" in body) updateData.type = body.type;
    if ("order" in body) updateData.order = body.order;

    console.log(`[/api/tasks/${taskId}] Prepared update data:`, updateData);

    // Check if updateData is empty
    if (Object.keys(updateData).length === 0) {
      console.log(`[/api/tasks/${taskId}] No valid fields to update.`);
      // Return current task data or a specific message
      const currentTask = await prisma.task.findUnique({
        where: { id: taskId },
      });
      return NextResponse.json(
        currentTask || { message: "No changes applied" }
      );
    }

    // Update the task
    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: updateData,
      include: {
        User: true,
      },
    });

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error(`[/api/tasks/${taskId}] Error updating task:`, error);
    return NextResponse.json(
      {
        message: "Internal Server Error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// DELETE /api/tasks/[taskId] - Delete a specific task
export async function DELETE(
  request: Request,
  { params }: { params: { taskId: string } }
) {
  try {
    const { userId } = await auth();
    const taskId = params.taskId;

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!taskId) {
      return new NextResponse("Task ID is required", { status: 400 });
    }

    // Delete the task directly - we'll let Prisma handle the not found case
    await prisma.task.delete({
      where: {
        id: taskId,
      },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("[TASK_DELETE]", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return new NextResponse("Task not found", { status: 404 });
      }
    }
    return new NextResponse("Internal Error", { status: 500 });
  }
}
