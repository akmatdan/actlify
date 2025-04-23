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

    // Placeholder: Return empty array until Decision model exists
    console.log(
      `[API][GET_VIDEO_DECISIONS] Placeholder hit for video ${videoId}. Returning empty array. Define Decision model in schema.prisma to implement.`
    );
    return NextResponse.json({ data: { decisions: [] } });

    /* // --- Uncomment and implement when Decision model exists --- 
    try {
        const decisions = await prisma.decision.findMany({
            where: {
                videoId: videoId,
            },
            orderBy: {
                 createdAt: 'desc',
             },
        });
        return NextResponse.json({ data: { decisions: decisions || [] } });
    } catch (modelError: any) {
        if (modelError.code === 'P2021' || modelError.message?.includes('Model 'Decision' does not exist')) {
             console.warn(`[API][GET_VIDEO_DECISIONS] Decision model not found in Prisma schema for video ${videoId}. Returning empty array.`);
             return NextResponse.json({ data: { decisions: [] } });
         } else {
             throw modelError;
         }
     }
    */
  } catch (error) {
    console.error("[API][GET_VIDEO_DECISIONS] Error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  } finally {
    // Prisma disconnect might not be needed if only returning placeholder
    // await prisma.$disconnect();
  }
}
