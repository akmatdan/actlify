import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(
  req: Request,
  {
    params,
  }: { params: { workspaceId: string; projectId: string; videoId: string } }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { videoId } = params;

    if (!videoId) {
      return new NextResponse("Video ID is required", { status: 400 });
    }

    // Assuming 'Task' model exists and has 'videoId'
    const tasks = await prisma.task.findMany({
      where: {
        videoId: videoId,
        // Optional: Authorization checks
      },
      // Include related data if needed by the frontend later
      // include: { assignees: true },
      orderBy: {
        // Optional: Sorting (e.g., by status or creation date)
        createdAt: "desc",
      },
    });

    return NextResponse.json({ data: { tasks: tasks || [] } });
  } catch (error) {
    console.error("[API][GET_VIDEO_TASKS] Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
