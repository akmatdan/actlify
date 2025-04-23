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

    const videoId = params.videoId;

    if (!videoId) {
      return new NextResponse("Video ID is required", { status: 400 });
    }

    // Use the correct model name 'aITask'
    const suggestedTasks = await prisma.aITask.findMany({
      where: {
        videoId: videoId,
        // Optional: Filter by status if needed, e.g., only 'suggested'
        // status: { not: 'Merged' }
      },
      orderBy: {
        // Optional: Sorting (e.g., by timestamp or creation)
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      data: { suggestedTasks: suggestedTasks || [] },
    });
  } catch (error) {
    console.error("[API][GET_VIDEO_SUGGESTED_TASKS] Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
