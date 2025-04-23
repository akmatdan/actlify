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

    const video = await prisma.video.findUnique({
      where: {
        id: videoId,
        // Optional: Add authorization checks if needed (e.g., check project/workspace membership)
      },
      select: {
        keyTopicPhrases: true, // Select only the needed field
      },
    });

    if (!video) {
      return new NextResponse("Video not found", { status: 404 });
    }

    return NextResponse.json({
      data: { keyTopicPhrases: video.keyTopicPhrases || [] },
    });
  } catch (error) {
    console.error("[API][GET_KEY_TOPICS] Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
