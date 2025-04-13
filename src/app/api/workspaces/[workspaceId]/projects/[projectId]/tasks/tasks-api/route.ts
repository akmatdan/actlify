import { NextRequest, NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { workspaceId: string } }
) {
  try {
    const user = await currentUser();

    if (!user || !user.id) {
      return NextResponse.json(
        { error: "Unauthorized: User not authenticated" },
        { status: 401 }
      );
    }

    // Find user in the database
    const dbUser = await client.user.findUnique({
      where: {
        clerkid: user.id,
      },
    });

    if (!dbUser) {
      return NextResponse.json(
        { error: "User not found in database" },
        { status: 404 }
      );
    }

    // Get tasks for this workspace
    const tasks = await (client as any).task.findMany({
      where: {
        workspaceId: params.workspaceId,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        Video: {
          select: {
            title: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { workspaceId: string } }
) {
  try {
    const user = await currentUser();

    if (!user || !user.id) {
      return NextResponse.json(
        { error: "Unauthorized: User not authenticated" },
        { status: 401 }
      );
    }

    // Find user in the database
    const dbUser = await client.user.findUnique({
      where: {
        clerkid: user.id,
      },
    });

    if (!dbUser) {
      return NextResponse.json(
        { error: "User not found in database" },
        { status: 404 }
      );
    }

    const { title, description, priority, videoId, timestamp, confidence } =
      await req.json();

    if (!title) {
      return NextResponse.json(
        { error: "Task title is required" },
        { status: 400 }
      );
    }

    // Set default due date (7 days from now)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7);

    // Create the task
    const task = await (client as any).task.create({
      data: {
        title,
        description: description || "",
        priority: priority || "Medium",
        status: "To Do", // Default status for new tasks
        dueDate,
        videoId,
        workspaceId: params.workspaceId,
        userId: dbUser.id,
        fromSuggestion: true,
        confidence,
        timestamp,
      },
      include: {
        Video: {
          select: {
            title: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      task,
    });
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}
