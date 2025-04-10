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

    // Get the workspace
    const workspace = await client.workSpace.findUnique({
      where: {
        id: params.workspaceId,
      },
      select: {
        id: true,
        name: true,
        type: true,
        User: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
            image: true,
            email: true,
          },
        },
        members: {
          select: {
            id: true,
            User: {
              select: {
                id: true,
                firstname: true,
                lastname: true,
                image: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!workspace) {
      return NextResponse.json(
        { error: "Workspace not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      workspaceType: workspace.type,
      owner: workspace.User,
      members: workspace.members,
    });
  } catch (error) {
    console.error("Error fetching workspace members:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
