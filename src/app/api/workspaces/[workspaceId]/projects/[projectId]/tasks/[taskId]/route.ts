import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";
import { z } from "zod";

// Schema for task update validation
const taskUpdateSchema = z.object({
  status: z.string().optional(),
  order: z.number().optional(),
  text: z.string().optional(),
  estimation: z.string().optional(),
  type: z.string().optional(),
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
