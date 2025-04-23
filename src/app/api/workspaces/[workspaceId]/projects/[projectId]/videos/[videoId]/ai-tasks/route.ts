import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { PrismaClient } from "@prisma/client";
import { client } from "@/lib/prisma";
import { Member, User } from "@prisma/client";
// OpenAI is no longer needed here
// import OpenAI from "openai";

// const openai = new OpenAI();

// Timestamp formatter might still be useful if displaying times in UI later, keep for now
const formatTimestamp = (ms: number | undefined | null): string | null => {
  if (ms === null || ms === undefined || isNaN(ms) || ms < 0) {
    return null;
  }
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
};

const prisma = new PrismaClient();

type MemberWithUser = Member & {
  User: User | null;
};

const getInitials = (
  firstname: string | null,
  lastname: string | null
): string => {
  const first = firstname?.charAt(0) || "";
  const last = lastname?.charAt(0) || "";
  return (first + last).toUpperCase() || "NA";
};

// Handles GETTING existing AITasks for a specific video
export async function GET(
  req: NextRequest,
  {
    params,
  }: { params: { workspaceId: string; projectId: string; videoId: string } }
) {
  console.log(`[/api/.../ai-tasks] GET request for videoId: ${params.videoId}`);
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Get workspace members to populate assignee options
    const workspaceMembers = await client.member.findMany({
      where: {
        workSpaceId: params.workspaceId,
      },
      include: {
        User: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
            email: true,
            image: true,
          },
        },
      },
    });

    // Directly fetch existing AI tasks
    const existingAiTasks = await client.aITask.findMany({
      where: {
        videoId: params.videoId,
      },
      include: {
        assignee: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
            email: true,
            image: true,
          },
        },
      },
    });

    if (existingAiTasks.length > 0) {
      console.log(
        `[/api/.../ai-tasks] Found and returning ${existingAiTasks.length} existing AITasks.`
      );

      // Transform tasks to include assignee information in the expected format
      const tasksWithAssignees = existingAiTasks.map((task) => {
        const assignee = task.assignee;
        return {
          ...task,
          assignees: assignee
            ? [
                {
                  id: assignee.id,
                  name:
                    `${assignee.firstname || ""} ${
                      assignee.lastname || ""
                    }`.trim() || assignee.email,
                  initials: getInitials(assignee.firstname, assignee.lastname),
                  avatar: assignee.image,
                },
              ]
            : [],
          availableAssignees: workspaceMembers
            .filter(
              (
                member
              ): member is MemberWithUser & {
                User: NonNullable<MemberWithUser["User"]>;
              } => member.User !== null
            )
            .map((member) => ({
              id: member.User.id,
              name:
                `${member.User.firstname || ""} ${
                  member.User.lastname || ""
                }`.trim() || member.User.email,
              initials: getInitials(
                member.User.firstname,
                member.User.lastname
              ),
              avatar: member.User.image,
            })),
        };
      });

      return NextResponse.json(tasksWithAssignees);
    } else {
      console.log(
        "[/api/.../ai-tasks] No existing AITasks found for this video. Returning empty array."
      );
      return NextResponse.json([]);
    }
  } catch (error) {
    console.error("[/api/.../ai-tasks] Error fetching AITasks:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Internal Server Error fetching AI tasks",
      },
      { status: 500 }
    );
  }
}

// Add PATCH endpoint to update task assignee
export async function PATCH(
  request: Request,
  {
    params,
  }: { params: { workspaceId: string; projectId: string; videoId: string } }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await request.json();
    const { taskId, assigneeId } = body;

    if (!taskId) {
      return new NextResponse("Task ID is required", { status: 400 });
    }

    const updatedTask = await prisma.aITask.update({
      where: {
        id: taskId,
        videoId: params.videoId,
      },
      data: {
        assigneeId: assigneeId || null,
      },
      include: {
        assignee: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
            email: true,
            image: true,
          },
        },
      },
    });

    // Transform the response to match the expected format
    const assignee = updatedTask.assignee;
    const transformedTask = {
      ...updatedTask,
      assignees: assignee
        ? [
            {
              id: assignee.id,
              name:
                `${assignee.firstname || ""} ${
                  assignee.lastname || ""
                }`.trim() || assignee.email,
              initials: getInitials(assignee.firstname, assignee.lastname),
              avatar: assignee.image,
            },
          ]
        : [],
    };

    return NextResponse.json(transformedTask);
  } catch (error) {
    console.error("[/api/.../ai-tasks] Error updating task assignee:", error);
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Internal Server Error updating task assignee",
      },
      { status: 500 }
    );
  }
}

// Remove all the previous logic for checking suggested tasks and calling OpenAI
