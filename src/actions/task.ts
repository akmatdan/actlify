"use server";

import { client } from "@/lib/prisma";
import { Task } from "@prisma/client";

export const getTasksByProjectId = async (
  projectId: string
): Promise<{ data: Task[] | null; error: string | null }> => {
  try {
    // First check if project exists (optional, but good practice)
    const projectExists = await client.project.findUnique({
      where: { id: projectId },
      select: { id: true }, // Only need to select id to check existence
    });

    if (!projectExists) {
      return { data: null, error: "Project not found." };
    }

    const tasks = await client.task.findMany({
      where: {
        projectId: projectId,
      },
      orderBy: {
        // Define default sorting if needed, e.g., by createdAt or status
        createdAt: "asc",
      },
      // Include related data if needed for task cards (e.g., assignee user)
      // include: {
      //   User: { // Assuming 'User' is the relation name for assignee
      //     select: { id: true, firstname: true, image: true }
      //   }
      // }
    });

    // findMany returns empty array if no tasks found, which is fine
    return { data: tasks, error: null };
  } catch (error) {
    console.error("Error fetching tasks by project ID:", error);
    return {
      data: null,
      error: "Failed to fetch tasks. Please try again.",
    };
  }
};

export const updateTaskOrder = async (
  taskId: string,
  newOrder: number
): Promise<{ success: boolean; error: string | null }> => {
  try {
    await client.task.update({
      where: { id: taskId },
      data: { order: newOrder },
    });

    return { success: true, error: null };
  } catch (error) {
    console.error("Error updating task order:", error);
    return {
      success: false,
      error: "Failed to update task order. Please try again.",
    };
  }
};

// TODO: Add actions for creating, updating, deleting tasks
