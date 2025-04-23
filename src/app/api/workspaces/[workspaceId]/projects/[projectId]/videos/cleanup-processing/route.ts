import { client } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const processingTimeout = 10 * 60 * 1000; // 10 minutes in milliseconds
    const staleDate = new Date(Date.now() - processingTimeout);

    // Find and update all videos that have been processing for too long
    const updatedVideos = await client.video.updateMany({
      where: {
        processing: true,
        createdAt: {
          lt: staleDate,
        },
      },
      data: {
        processing: false,
      },
    });

    return NextResponse.json({
      message: `Reset ${updatedVideos.count} stale processing videos`,
      count: updatedVideos.count,
    });
  } catch (error) {
    console.error("Error cleaning up processing videos:", error);
    return NextResponse.json(
      { error: "Failed to cleanup processing videos" },
      { status: 500 }
    );
  }
}
