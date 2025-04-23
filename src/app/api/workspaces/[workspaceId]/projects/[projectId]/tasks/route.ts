import { NextRequest, NextResponse } from "next/server";
import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server"; // Use server auth

// POST: Create a new task within a specific project
export async function POST(
  req: NextRequest,
  { params }: { params: { workspaceId: string; projectId: string } } // Get projectId from params
) {
  console.log("[/api/workspaces/.../tasks] POST request received");
  try {
    const { userId: clerkId } = await auth(); // Use server auth
    if (!clerkId) {
      console.log(
        "[/api/workspaces/.../tasks] Unauthorized: No Clerk user found"
      );
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.log(`[/api/workspaces/.../tasks] Clerk user found: ${clerkId}`);

    const dbUser = await client.user.findUnique({
      where: { clerkid: clerkId },
      select: { id: true },
    });

    if (!dbUser) {
      console.log(
        `[/api/workspaces/.../tasks] Database user not found for Clerk ID: ${clerkId}`
      );
      return NextResponse.json(
        { error: "User not found in database" },
        { status: 404 }
      );
    }
    console.log(
      `[/api/workspaces/.../tasks] Database user found: ${dbUser.id}`
    );

    const data = await req.json();
    console.log("[/api/workspaces/.../tasks] Request data:", data);

    // Basic validation (projectId comes from params now)
    if (!data.title || !data.status || !data.priority) {
      console.log(
        "[/api/workspaces/.../tasks] Bad request: Missing required fields"
      );
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Prepare data for task creation, adding projectId from params
    const taskCreateData = {
      ...data,
      userId: dbUser.id,
      projectId: params.projectId, // Use projectId from URL params
    };

    console.log(
      "[/api/workspaces/.../tasks] Creating task with data:",
      taskCreateData
    );
    const task = await client.task.create({
      data: taskCreateData,
      include: {
        User: true, // Include user if needed by frontend
        // Add other includes as necessary
      },
    });
    console.log("[/api/workspaces/.../tasks] Task created successfully:", task);

    return NextResponse.json(task, { status: 201 }); // Return 201 Created status
  } catch (error) {
    console.error("[/api/workspaces/.../tasks] Error creating task:", error);
    return NextResponse.json(
      {
        error: "Failed to create task",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// GET: List all tasks for a specific project
export async function GET(
  req: NextRequest,
  { params }: { params: { workspaceId: string; projectId: string } }
) {
  console.log("[/api/workspaces/.../tasks] GET request received");
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) {
      console.log(
        "[/api/workspaces/.../tasks] Unauthorized: No Clerk user found"
      );
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { projectId } = params;

    // Optional: Add authorization check - does user have access to this project?

    console.log(
      `[/api/workspaces/.../tasks] Fetching tasks for project: ${projectId}`
    );
    const tasks = await client.task.findMany({
      where: {
        projectId: projectId,
      },
      include: {
        User: true, // Include user details
        // Add other includes as necessary
      },
      orderBy: {
        // Optional: Specify an order, e.g., by status or createdAt
        order: "asc", // Assuming you have an order field
        createdAt: "desc",
      },
    });
    console.log(
      `[/api/workspaces/.../tasks] Found ${tasks.length} tasks for project ${projectId}`
    );

    return NextResponse.json({ data: tasks || [] });
  } catch (error) {
    console.error("[/api/workspaces/.../tasks] Error fetching tasks:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch tasks",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
