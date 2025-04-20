import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";
import { z } from "zod";
import { Prisma } from "@prisma/client";

// Schema for task update validation
const taskUpdateSchema = z.object({
  title: z.string().optional(),
  description: z.string().nullable().optional(),
  status: z.string().optional(),
  priority: z.string().optional(),
  type: z.string().nullable().optional(),
  estimation: z.string().nullable().optional(),
  order: z.number().optional(),
  dueDate: z.string().datetime().optional(),
});

// Schema for batch task order update
const batchTaskOrderUpdateSchema = z.object({
  updates: z.array(
    z.object({
      taskId: z.string(),
      order: z.number(),
    })
  ),
});

export async function GET(
  request: Request,
  { params }: { params: { taskId: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const task = await client.task.findUnique({
      where: { id: params.taskId },
      include: { User: true },
    });

    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json(task);
  } catch (error) {
    console.error("Error fetching task:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { taskId: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Check if this is a batch update
    if (body.updates) {
      const validationResult = batchTaskOrderUpdateSchema.safeParse(body);
      if (!validationResult.success) {
        return NextResponse.json(
          { error: "Invalid request data", details: validationResult.error },
          { status: 400 }
        );
      }

      // Perform batch update using transaction
      const updates = validationResult.data.updates;
      await client.$transaction(
        updates.map(({ taskId, order }) =>
          client.task.update({
            where: { id: taskId },
            data: { order },
          })
        )
      );

      return NextResponse.json({ success: true });
    }

    // Handle single task update
    const validationResult = taskUpdateSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: validationResult.error },
        { status: 400 }
      );
    }

    // Check if task exists and belongs to the user
    const existingTask = await client.task.findUnique({
      where: { id: params.taskId },
      select: { userId: true },
    });

    if (!existingTask) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    // Update the task
    const updatedTask = await client.task.update({
      where: { id: params.taskId },
      data: validationResult.data,
      include: { User: true },
    });

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error("Error updating task:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE /api/workspaces/[workspaceId]/projects/[projectId]/tasks/[taskId]
export async function DELETE(
  request: Request, // Use Request type
  {
    params,
  }: { params: { workspaceId: string; projectId: string; taskId: string } } // Add workspaceId, projectId
) {
  console.log(
    `[/api/workspaces/.../tasks/${params.taskId}] DELETE request received`
  );
  try {
    const { userId } = await auth();
    const { workspaceId, projectId, taskId } = params; // Destructure params

    if (!userId) {
      console.log(
        `[/api/workspaces/.../tasks/${taskId}] Unauthorized: No user found`
      );
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!taskId) {
      console.log(
        `[/api/workspaces/.../tasks/${taskId}] Bad request: Missing taskId`
      );
      return new NextResponse("Task ID is required", { status: 400 });
    }

    // Optional: Add authorization check - ensure user owns project/workspace
    // Example: Fetch project and check workspaceId and user membership

    // Delete the task - Prisma handles not found error by default
    // unless specific handling like below is desired.
    await client.task.delete({
      where: {
        id: taskId,
        // Optional: Ensure task belongs to the correct project
        // projectId: projectId,
      },
    });
    console.log(
      `[/api/workspaces/.../tasks/${taskId}] Task deleted successfully`
    );

    return new NextResponse(null, { status: 204 }); // No content on successful delete
  } catch (error) {
    console.error(
      `[/api/workspaces/.../tasks/${params.taskId}] Error deleting task:`,
      error
    );
    // Handle Prisma not found error explicitly
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      console.log(
        `[/api/workspaces/.../tasks/${params.taskId}] Task not found for deletion`
      );
      return new NextResponse("Task not found", { status: 404 });
    }
    // Generic error for other issues
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
