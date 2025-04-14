import { NextRequest, NextResponse } from "next/server";
import { client } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
  console.log("[/api/tasks] POST request received");
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      console.log("[/api/tasks] Unauthorized: No Clerk user found");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.log(`[/api/tasks] Clerk user found: ${clerkUser.id}`);

    // Find the corresponding database user using the Clerk ID
    const dbUser = await client.user.findUnique({
      where: {
        clerkid: clerkUser.id,
      },
    });

    if (!dbUser) {
      console.log(
        `[/api/tasks] Database user not found for Clerk ID: ${clerkUser.id}`
      );
      // This indicates a sync issue or the user doesn't exist in your DB
      return NextResponse.json(
        { error: "User not found in database" },
        { status: 404 }
      );
    }
    console.log(`[/api/tasks] Database user found: ${dbUser.id}`);

    const data = await req.json();
    console.log("[/api/tasks] Request data:", data);

    // Basic validation (add more as needed)
    if (!data.title || !data.projectId || !data.status || !data.priority) {
      console.log("[/api/tasks] Bad request: Missing required fields");
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Prepare data for task creation using the database user's UUID
    const taskCreateData = {
      ...data,
      userId: dbUser.id, // Use the database User ID (UUID)
    };

    console.log("[/api/tasks] Creating task with data:", taskCreateData);
    const task = await client.task.create({
      data: taskCreateData,
      include: {
        User: true,
      },
    });
    console.log("[/api/tasks] Task created successfully:", task);

    return NextResponse.json(task);
  } catch (error) {
    console.error("[/api/tasks] Error creating task:", error);
    // Check for Prisma-specific errors if needed
    return NextResponse.json(
      {
        error: "Failed to create task",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
