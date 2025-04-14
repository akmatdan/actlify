import { NextRequest, NextResponse } from "next/server";
import { client } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { projectId: string } }
) {
  console.log(`[/api/projects/${params.projectId}/tasks] GET request received`);
  try {
    // Optional: Add authentication/authorization if needed
    // const user = await currentUser();
    // if (!user) { ... }
    // Check if user has access to this project

    const { projectId } = params;

    if (!projectId) {
      console.log("[/api/projects/.../tasks] Bad request: Missing projectId");
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      );
    }

    const tasks = await client.task.findMany({
      where: { projectId: projectId },
      include: {
        User: true, // Include assigned user details
        // Add other relations if needed by the frontend (like assignees)
      },
      orderBy: [
        // Correct format: Array of order objects
        { order: "asc" }, // Order by custom order field first
        { createdAt: "desc" }, // Then by creation date
      ],
    });
    console.log(
      `[/api/projects/${projectId}/tasks] Found ${tasks.length} tasks`
    );

    return NextResponse.json(tasks);
  } catch (error) {
    console.error(`[/api/projects/.../tasks] Error fetching tasks:`, error);
    return NextResponse.json(
      {
        error: "Failed to fetch tasks",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
