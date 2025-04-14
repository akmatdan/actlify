import { NextRequest, NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { client } from "@/lib/prisma";

interface SuggestedTask {
  id: string;
  text: string;
  confidence: number;
  startTime: number;
  endTime?: number;
  speaker?: string | null;
}

interface CreateTaskRequest {
  suggestedTaskIds: string[];
  workspaceId?: string;
}

export async function POST(
  req: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const user = await currentUser();

    if (!user || !user.id) {
      return NextResponse.json(
        { error: "Unauthorized: User not authenticated" },
        { status: 401 }
      );
    }

    const requestData: CreateTaskRequest = await req.json();
    const { suggestedTaskIds, workspaceId } = requestData;

    if (
      !suggestedTaskIds ||
      !Array.isArray(suggestedTaskIds) ||
      suggestedTaskIds.length === 0
    ) {
      return NextResponse.json(
        { error: "Bad request: No task IDs provided" },
        { status: 400 }
      );
    }

    // Find user in the database
    const dbUser = await findUserByClerkId(user.id);
    if (!dbUser) {
      return NextResponse.json(
        { error: "User not found in database" },
        { status: 404 }
      );
    }

    // Verify the video exists and get workspace info
    const { video, targetWorkspaceId } = await getVideoAndWorkspace(
      params.videoId,
      workspaceId
    );
    if (!video) {
      return NextResponse.json({ error: "Video not found" }, { status: 404 });
    }

    if (!targetWorkspaceId) {
      return NextResponse.json(
        { error: "Workspace ID is required" },
        { status: 400 }
      );
    }

    // Get suggested tasks by IDs
    const suggestedTasks = await getSuggestedTasksByIds(
      suggestedTaskIds,
      params.videoId
    );
    if (suggestedTasks.length === 0) {
      return NextResponse.json(
        { error: "No suggested tasks found with the provided IDs" },
        { status: 404 }
      );
    }

    // Create tasks from suggestions
    const createdTasks = await createTasksFromSuggestions(
      suggestedTasks,
      params.videoId,
      targetWorkspaceId,
      dbUser.id
    );

    return NextResponse.json({
      success: true,
      createdCount: createdTasks.length,
      tasks: createdTasks,
    });
  } catch (error) {
    console.error("Error creating tasks from suggestions:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}

/**
 * Find a user by their Clerk ID
 */
async function findUserByClerkId(clerkId: string) {
  return await client.user.findUnique({
    where: {
      clerkid: clerkId,
    },
  });
}

/**
 * Get video and determine the target workspace ID
 */
async function getVideoAndWorkspace(
  videoId: string,
  providedWorkspaceId?: string
) {
  const video = await client.video.findUnique({
    where: {
      id: videoId,
    },
    include: {
      Project: {
        include: {
          WorkSpace: true,
        },
      },
    },
  });

  const targetWorkspaceId =
    providedWorkspaceId || video?.Project?.WorkSpace?.id;

  return { video, targetWorkspaceId };
}

/**
 * Get suggested tasks by IDs for a specific video
 */
async function getSuggestedTasksByIds(
  taskIds: string[],
  videoId: string
): Promise<SuggestedTask[]> {
  return await client.suggestedTask.findMany({
    where: {
      id: {
        in: taskIds,
      },
      videoId: videoId,
    },
  });
}

/**
 * Create tasks from the suggested tasks
 */
async function createTasksFromSuggestions(
  suggestedTasks: SuggestedTask[],
  videoId: string,
  workspaceId: string,
  userId: string
) {
  const video = await client.video.findUnique({
    where: { id: videoId },
    select: { projectId: true },
  });

  if (!video?.projectId) {
    throw new Error("Video's project not found");
  }

  return await Promise.all(
    suggestedTasks.map(async (suggestedTask) => {
      const priority = calculatePriority(suggestedTask.confidence);
      const timestamp = formatTimestamp(suggestedTask.startTime);

      return client.task.create({
        data: {
          title: suggestedTask.text,
          description: `Task suggested from video at ${timestamp}`,
          priority,
          status: "To Do",
          videoId,
          workspaceId,
          userId,
          projectId: video.projectId,
          fromSuggestion: true,
          confidence: suggestedTask.confidence.toString(),
          timestamp,
        },
      });
    })
  );
}

/**
 * Calculate priority based on confidence score
 */
function calculatePriority(confidenceValue: number): "High" | "Medium" | "Low" {
  if (confidenceValue > 0.8) return "High";
  if (confidenceValue < 0.5) return "Low";
  return "Medium";
}

/**
 * Format timestamp from milliseconds to MM:SS format
 */
function formatTimestamp(timeInMs: number): string {
  const timeInSeconds = Math.floor(timeInMs / 1000);
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}
