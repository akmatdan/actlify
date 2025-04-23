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
    // NOTE: Using client as any temporarily to bypass potential type issues
    // if Task model doesn't explicitly have workspaceId relation mapped.
    // Ensure Task model has workspaceId field.
    const tasks = await (client as any).task.findMany({
      where: {
        workspaceId: params.workspaceId,
        // Optional: Add further authorization - ensure user is part of this workspace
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
        // Include Project details if needed
        Project: {
          select: { id: true, name: true },
        },
        // Include User details if needed
        User: {
          select: { id: true, firstname: true, lastname: true, image: true },
        },
      },
    });

    return NextResponse.json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.error("Error fetching tasks by workspace:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
