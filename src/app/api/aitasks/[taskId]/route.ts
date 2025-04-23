import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@prisma/client";

// Schema for AiTask updates
const aiTaskUpdateSchema = z.object({
  title: z.string().optional(),
  description: z.string().nullish(),
  priority: z.string().optional(),
  status: z.string().optional(),
  type: z.string().nullish(),
  estimation: z.string().nullish(),
  // Handle assigneeId specifically: allow string or null, transform empty string to null
  assigneeId: z
    .string()
    .optional()
    .transform((val) => (val === "" ? null : val)),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: { taskId: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const taskId = params.taskId;
    if (!taskId) {
      return NextResponse.json(
        { error: "Task ID parameter is required" },
        { status: 400 }
      );
    }

    const body = await req.json();

    // Validate and transform the request body
    const validationResult = aiTaskUpdateSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Invalid request data",
          details: validationResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    // Explicitly prepare data, handling potential undefined from transform
    const dataToUpdate: Prisma.AITaskUpdateInput = {};

    // Add fields only if they are defined and not null (except title/priority/status which might just need defined check)
    if (validationResult.data.title !== undefined)
      dataToUpdate.title = validationResult.data.title;
    if (validationResult.data.description)
      dataToUpdate.description = validationResult.data.description; // Only add if truthy (non-empty, non-null)
    if (validationResult.data.priority !== undefined)
      dataToUpdate.priority = validationResult.data.priority;
    if (validationResult.data.status !== undefined)
      dataToUpdate.status = validationResult.data.status;
    if (validationResult.data.type)
      dataToUpdate.type = validationResult.data.type; // Only add if truthy
    if (validationResult.data.estimation)
      dataToUpdate.estimation = validationResult.data.estimation; // Only add if truthy

    // Handle assignee connection/disconnection
    if (validationResult.data.assigneeId !== undefined) {
      // Check if assigneeId was part of the input
      if (validationResult.data.assigneeId === null) {
        // Disconnect if value is null (explicitly unassigned)
        dataToUpdate.assignee = { disconnect: true };
      } else {
        // Connect if value is a string ID
        dataToUpdate.assignee = {
          connect: { id: validationResult.data.assigneeId },
        };
      }
    }

    // TODO: Optional - Add authorization check

    const updatedTask = await client.aITask.update({
      where: { id: taskId },
      data: dataToUpdate, // Use prepared data
      include: {
        assignee: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error("[API][PATCH_AITASK] Error:", error);
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return NextResponse.json({ error: "AiTask not found" }, { status: 404 });
    }
    return new NextResponse(
      error instanceof Error ? error.message : "Internal Server Error",
      { status: 500 }
    );
  }
}
