"use server";

import { client } from "@/lib/prisma";
import { Project, Video } from "@prisma/client";

export const getProjectsByWorkspaceId = async (
  workspaceId: string
): Promise<{ data: Project[] | null; error: string | null }> => {
  try {
    const projects = await client.project.findMany({
      where: {
        workspaceId: workspaceId,
      },
      orderBy: {
        createdAt: "asc", // Or 'name', etc.
      },
    });

    if (!projects) {
      return { data: [], error: "No projects found" };
    }

    return { data: projects, error: null };
  } catch (error) {
    console.error("Error fetching projects by workspace:", error);
    return {
      data: null,
      error: "Failed to fetch projects. Please try again.",
    };
  }
};

export const getProjectById = async (
  projectId: string
): Promise<{ data: Project | null; error: string | null }> => {
  try {
    const project = await client.project.findUnique({
      where: {
        id: projectId,
      },
      // Include the workspace name for breadcrumbs/header display
      include: {
        WorkSpace: {
          select: { name: true },
        },
      },
    });

    if (!project) {
      return { data: null, error: "Project not found." };
    }

    return { data: project, error: null };
  } catch (error) {
    console.error("Error fetching project by ID:", error);
    return {
      data: null,
      error: "Failed to fetch project details. Please try again.",
    };
  }
};

export const getVideosByProjectId = async (
  projectId: string
): Promise<{ data: Video[] | null; error: string | null }> => {
  try {
    // Check if project exists (optional but good practice)
    const projectExists = await client.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!projectExists) {
      return { data: null, error: "Project not found." };
    }

    const videos = await client.video.findMany({
      where: {
        projectId: projectId,
      },
      orderBy: {
        createdAt: "desc", // Show newest videos first
      },
      // Fetch the full video object for now
    });

    return { data: videos, error: null };
  } catch (error) {
    console.error("Error fetching videos by project ID:", error);
    return {
      data: null,
      error: "Failed to fetch videos. Please try again.",
    };
  }
};

// Create a new project within a workspace
export const createProject = async (
  workspaceId: string,
  name: string,
  description?: string
): Promise<{ data: Project | null; error: string | null }> => {
  try {
    // Optional: Add verification here to ensure the user has access to the workspaceId
    // const hasAccess = await verifyAccessToWorkspace(workspaceId); // Example
    // if (hasAccess.status !== 200) {
    //   return { data: null, error: "Unauthorized access to workspace." };
    // }

    const newProject = await client.project.create({
      data: {
        name,
        description: description || null, // Set to null if undefined/empty
        workspaceId,
      },
    });

    if (!newProject) {
      throw new Error("Failed to create project in database.");
    }

    return { data: newProject, error: null };
  } catch (error) {
    console.error("Error creating project:", error);
    return {
      data: null,
      error:
        error instanceof Error ? error.message : "Failed to create project.",
    };
  }
};
