import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { id } = params;

    const personalworkspaceId = await client.user.findUnique({
      where: {
        id,
      },
      select: {
        workspace: {
          where: {
            type: "PERSONAL",
          },
          select: {
            id: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    const startProcessingVideo = await client.workSpace.update({
      where: {
        id: personalworkspaceId?.workspace[0].id,
      },
      data: {
        videos: {
          create: {
            source: body.filename,
            userId: id,
            title: "Untitled Video",
            description:
              "No summary provided, please edit or upgrade to PRO to get a summary and title",
            processing: true,
          },
        },
      },
      select: {
        videos: {
          where: {
            source: body.filename,
            userId: id,
          },
          select: {
            id: true,
            title: true,
            description: true,
            source: true,
            processing: true,
            createdAt: true,
            User: {
              select: {
                firstname: true,
                lastname: true,
                image: true,
                subscription: {
                  select: {
                    plan: true,
                  },
                },
              },
            },
          },
        },
        User: {
          select: {
            subscription: {
              select: {
                plan: true,
              },
            },
          },
        },
      },
    });

    if (startProcessingVideo) {
      const video = startProcessingVideo.videos[0];
      return NextResponse.json({
        status: 200,
        plan: startProcessingVideo.User?.subscription?.plan,
        video: video,
      });
    }
    return NextResponse.json({ status: 400 });
  } catch (error) {
    console.log("🔴 Error in processing video", error);
    return NextResponse.json({
      status: 500,
      error: "Failed to start processing video",
    });
  }
}
