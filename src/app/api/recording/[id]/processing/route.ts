import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const clerkId = params.id;
  let filename: string | undefined;
  let workspaceId: string | undefined;

  try {
    const body = await req.json();
    filename = body.filename;
    workspaceId = body.workspaceId;

    if (!filename) {
      return NextResponse.json(
        { status: 400, error: "Filename is missing in the request body." },
        { status: 400 }
      );
    }

    if (!workspaceId) {
      return NextResponse.json(
        { status: 400, error: "Workspace ID is missing in the request body." },
        { status: 400 }
      );
    }

    console.log(
      `[API /processing] Clerk ID: ${clerkId}, Filename: ${filename}, Workspace: ${workspaceId} - Finding user...`
    );

    const user = await client.user.findUnique({
      where: {
        clerkid: clerkId,
      },
      select: {
        id: true,
        subscription: {
          select: { plan: true },
        },
        analyticsUsage: true,
      },
    });

    if (!user) {
      console.error(
        `[API /processing] User not found with Clerk ID: ${clerkId}`
      );
      return NextResponse.json(
        { status: 404, error: "User not found." },
        { status: 404 }
      );
    }

    const dbUserId = user.id;

    // Find the first project in the specified workspace
    const firstProject = await client.project.findFirst({
      where: { workspaceId: workspaceId },
      orderBy: { createdAt: "asc" }, // Get the oldest/first one
      select: { id: true },
    });

    if (!firstProject) {
      console.error(
        `[API /processing] No project found in Workspace ID: ${workspaceId} for User ID: ${dbUserId}`
      );
      return NextResponse.json(
        { status: 404, error: "No project found in the specified workspace." },
        { status: 404 }
      );
    }

    const projectId = firstProject.id;

    console.log(
      `[API /processing] Clerk ID: ${clerkId}, Filename: ${filename} - Found DB User ID: ${dbUserId}. Creating video record in Project: ${projectId} (Workspace: ${workspaceId})...`
    );

    const newVideo = await client.video.create({
      data: {
        source: filename,
        title: "Untitled Video",
        description: "Description...",
        processing: true,
        projectId: projectId,
        userId: dbUserId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        source: true,
        processing: true,
        createdAt: true,
      },
    });

    console.log(
      `[API /processing] Clerk ID: ${clerkId}, Filename: ${filename}, Workspace: ${workspaceId} - Video record created with ID: ${newVideo.id}`
    );

    return NextResponse.json({
      status: 200,
      plan: user.subscription?.plan ?? "FREE",
      analyticsUsage: user.analyticsUsage ?? 0,
      video: newVideo,
    });
  } catch (error) {
    console.error(
      `🔴 Error in processing video API (Clerk ID: ${clerkId}, File: ${filename}, Workspace: ${workspaceId}):`,
      error
    );
    return NextResponse.json(
      { status: 500, error: "Failed to start processing video" },
      { status: 500 }
    );
  }
}
