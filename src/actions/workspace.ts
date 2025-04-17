"use server";

import { client } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { sendEmail } from "./user";
import { createClient, OAuthStrategy } from "@wix/sdk";
import { items } from "@wix/data";
import axios from "axios";
import { PrismaClient, Task, User } from "@prisma/client";

const prisma = new PrismaClient();

// Define TaskWithUser type locally in this file
// (Consider moving to a shared types file later)
type TaskWithUser = Task & {
  User: User | null;
  // Add other potential relations included in getProjectTasks if needed
  // assignees?: User[];
};

export const verifyAccessToWorkspace = async (workspaceId: string) => {
  try {
    const user = await currentUser();
    if (!user) return { status: 403 };

    const isUserInWorkspace = await client.workSpace.findUnique({
      where: {
        id: workspaceId,
        OR: [
          {
            User: {
              clerkid: user.id,
            },
          },
          {
            members: {
              every: {
                User: {
                  clerkid: user.id,
                },
              },
            },
          },
        ],
      },
    });
    return {
      status: 200,
      data: { workspace: isUserInWorkspace },
    };
  } catch (error) {
    return {
      status: 403,
      data: { workspace: null },
    };
  }
};

export const getWorkspaceFolders = async (workSpaceId: string) => {
  // Remove mock data logic
  // console.log("⚠️ RETURNING MOCK FOLDER DATA FOR SCREENSHOT ⚠️");
  // const mockFolders = [...];
  // return { status: 200, data: mockFolders };

  // --- Restore Original Code ---
  try {
    const user = await currentUser(); // Re-add user check if needed for authorization
    if (!user) return { status: 403, data: [] };

    // Verify user has access to this workspace (example check)
    const access = await verifyAccessToWorkspace(workSpaceId);
    if (access.status !== 200) {
      return { status: 403, data: [] };
    }

    const folders = await prisma.folder.findMany({
      where: {
        workSpaceId,
        // Add other conditions like userId if folders are user-specific within workspace
        // userId: user.id // Example if folders are tied to user
      },
      include: {
        _count: {
          select: {
            videos: true, // Ensure video count is included
          },
        },
      },
      orderBy: {
        createdAt: "desc", // Or your preferred order
      },
    });

    // Return data even if empty, status 200 indicates success
    return { status: 200, data: folders };
  } catch (error) {
    console.error(
      `Error fetching folders for workspace ${workSpaceId}:`,
      error
    );
    return { status: 500, data: [], message: "Failed to fetch folders" }; // Return empty array on error
  }
};

export const getAllUserVideos = async (projectId: string) => {
  // Remove mock data logic
  // console.log(`⚠️ RETURNING MOCK VIDEO DATA FOR PROJECT: ${projectId} ⚠️`);
  // const mockVideos = [...];
  // return { status: 200, data: mockVideos as any };

  // --- Restore Original Code ---
  console.log(`Fetching all videos for PROJECT: ${projectId}`);
  if (!projectId) {
    console.error("getAllUserVideos (by Project): projectId is required");
    // Consider throwing error for useQuery or return structured error
    return { status: 400, data: [], message: "Project ID is required" };
  }

  try {
    const user = await currentUser(); // Check user
    if (!user) return { status: 403, data: [] };

    // TODO: Add check if user has access to this projectId

    const videos = await prisma.video.findMany({
      where: {
        projectId: projectId,
        // Add other conditions like userId if needed
      },
      include: {
        User: {
          // Select necessary User fields
          select: {
            id: true,
            firstname: true,
            lastname: true,
            image: true,
            // Avoid fetching sensitive fields unless needed
          },
        },
        Folder: {
          // Select necessary Folder fields
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    console.log(`Found ${videos.length} videos for project ${projectId}`);
    return { status: 200, data: videos };
  } catch (error) {
    console.error(`Error fetching videos for project ${projectId}:`, error);
    return {
      status: 500,
      data: [],
      message: "Failed to fetch videos for the project",
    };
  }
};

export const getWorkSpaces = async () => {
  try {
    const user = await currentUser();

    if (!user) return { status: 404 };

    const workspaces = await client.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        subscription: {
          select: {
            plan: true,
          },
        },
        workspace: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
        members: {
          select: {
            WorkSpace: {
              select: {
                id: true,
                name: true,
                type: true,
              },
            },
          },
        },
      },
    });

    if (workspaces) {
      return { status: 200, data: workspaces };
    }
  } catch (error) {
    return { status: 400 };
  }
};

export const createWorkspace = async (name: string) => {
  try {
    const user = await currentUser();
    if (!user) return { status: 404 };
    const userData = await client.user.findUnique({
      where: {
        clerkid: user.id,
      },
      select: {
        subscription: {
          select: {
            plan: true,
          },
        },
        firstname: true,
      },
    });

    if (userData?.subscription?.plan === "PRO") {
      const result = await client.$transaction(async (tx) => {
        const updatedUser = await tx.user.update({
          where: {
            clerkid: user.id,
          },
          data: {
            workspace: {
              create: {
                name,
                type: "PUBLIC",
              },
            },
          },
          select: {
            workspace: {
              orderBy: {
                createdAt: "desc",
              },
              take: 1,
              select: {
                id: true,
              },
            },
          },
        });

        const newWorkspaceId = updatedUser.workspace[0]?.id;

        if (!newWorkspaceId) {
          throw new Error("Failed to retrieve new workspace ID.");
        }

        await tx.project.create({
          data: {
            name: "Untitled Project",
            description: "Your default project.",
            workspaceId: newWorkspaceId,
          },
        });

        return { status: 201, data: "Workspace Created" };
      });

      return result;
    }
    return {
      status: 401,
      data: "You are not authorized to create a workspace.",
    };
  } catch (error) {
    return { status: 400 };
  }
};

export const renameFolders = async (folderId: string, name: string) => {
  try {
    const folder = await client.folder.update({
      where: {
        id: folderId,
      },
      data: {
        name,
      },
    });
    if (folder) {
      return { status: 200, data: "Folder Renamed" };
    }
    return { status: 400, data: "Folder does not exist" };
  } catch (error) {
    return { status: 500, data: "Opps! something went wrong" };
  }
};

export const createFolder = async (workspaceId: string) => {
  try {
    const isNewFolder = await client.workSpace.update({
      where: {
        id: workspaceId,
      },
      data: {
        folders: {
          create: { name: "Untitled" },
        },
      },
    });
    if (isNewFolder) {
      return { status: 200, message: "New Folder Created" };
    }
  } catch (error) {
    return { status: 500, message: "Oppse something went wrong" };
  }
};

export const getFolderInfo = async (folderId: string) => {
  try {
    const folder = await client.folder.findUnique({
      where: {
        id: folderId,
      },
      select: {
        name: true,
        _count: {
          select: {
            videos: true,
          },
        },
      },
    });
    if (folder)
      return {
        status: 200,
        data: folder,
      };
    return {
      status: 400,
      data: null,
    };
  } catch (error) {
    return {
      status: 500,
      data: null,
    };
  }
};

export const moveVideoLocation = async (
  videoId: string,
  folderId: string,
  targetProjectId: string
) => {
  try {
    // TODO: Verify user has access to videoId, folderId, and targetProjectId

    const updatedVideo = await client.video.update({
      where: { id: videoId },
      data: {
        projectId: targetProjectId,
        folderId: folderId === "root" ? null : folderId,
      },
    });
    if (updatedVideo)
      return { status: 200, data: "folder changed successfully" };
    return { status: 404, data: "workspace/folder not found" };
  } catch (error) {
    return { status: 500, data: "Oops! something went wrong" };
  }
};

export const getPreviewVideo = async (videoId: string) => {
  console.log(`[getPreviewVideo] Fetching video with ID: ${videoId}`);
  try {
    const user = await currentUser();
    if (!user) {
      console.error("[getPreviewVideo] Failed to get current user.");
      return { status: 404 };
    }
    console.log(`[getPreviewVideo] User found: ${user.id}`);

    const video = await client.video.findUnique({
      where: {
        id: videoId,
      },
      select: {
        id: true,
        title: true,
        source: true,
        description: true,
        createdAt: true,
        processing: true,
        transcript: true,
        views: true,
        projectId: true,
        Folder: {
          select: {
            id: true,
            WorkSpace: {
              select: { id: true },
            },
          },
        },
        Project: {
          select: {
            workspaceId: true,
          },
        },
        suggestedTasks: {
          select: {
            id: true,
            text: true,
            confidence: true,
            startTime: true,
            endTime: true,
            speaker: true,
          },
          orderBy: {
            startTime: "asc",
          },
        },
        User: {
          select: {
            id: true,
            createdAt: true,
            email: true,
            firstname: true,
            lastname: true,
            clerkid: true,
            image: true,
            trial: true,
            firstView: true,
            analyticsUsage: true,
            subscription: {
              select: {
                plan: true,
              },
            },
          },
        },
      },
    });

    if (video) {
      console.log(
        `[getPreviewVideo] Found video: ${video.id}, Title: ${video.title}`
      );
      // Log the fetched user data including analyticsUsage
      console.log(
        `[getPreviewVideo] Fetched User Data: Plan=${video.User?.subscription?.plan}, Usage=${video.User?.analyticsUsage}`
      );
      return {
        status: 200,
        data: video,
      };
    }

    console.warn(`[getPreviewVideo] Video not found in DB for ID: ${videoId}`);
    return { status: 404 };
  } catch (error) {
    console.error(
      `[getPreviewVideo] Error fetching video ID ${videoId}:`,
      error
    );
    return { status: 400 };
  }
};

export const sendEmailForFirstView = async (videoId: string) => {
  try {
    const user = await currentUser();
    if (!user) return { status: 404 };
    const firstViewSettings = await client.user.findUnique({
      where: { clerkid: user.id },
      select: {
        firstView: true,
      },
    });
    if (!firstViewSettings?.firstView) return;

    const video = await client.video.findUnique({
      where: {
        id: videoId,
      },
      select: {
        title: true,
        views: true,
        User: {
          select: {
            email: true,
          },
        },
      },
    });
    if (video && video.views === 0) {
      await client.video.update({
        where: {
          id: videoId,
        },
        data: {
          views: video.views + 1,
        },
      });

      const { transporter, mailOptions } = await sendEmail(
        video.User?.email!,
        "You got a viewer",
        `Your video ${video.title} just got its first viewer`
      );

      transporter.sendMail(mailOptions, async (error, info) => {
        if (error) {
          console.log(error.message);
        } else {
          const notification = await client.user.update({
            where: { clerkid: user.id },
            data: {
              notification: {
                create: {
                  content: mailOptions.text,
                },
              },
            },
          });
          if (notification) {
            return { status: 200 };
          }
        }
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const editVideoInfo = async (
  videoId: string,
  title: string,
  description: string
) => {
  try {
    const video = await client.video.update({
      where: { id: videoId },
      data: {
        title,
        description,
      },
    });
    if (video) return { status: 200, data: "Video successfully updated" };
    return { status: 404, data: "Video not found" };
  } catch (error) {
    return { status: 400 };
  }
};

export const getWixContent = async () => {
  try {
    const myWixClient = createClient({
      modules: { items },
      auth: OAuthStrategy({
        clientId: process.env.WIX_OAUTH_KEY as string,
      }),
    });

    try {
      const videos = await myWixClient.items.query("actlify-videos").find();

      const videoIds = videos.items
        .map((v) => v.title)
        .filter((id): id is string => typeof id === "string");

      if (!videoIds.length) {
        return { status: 200, data: [] };
      }

      const video = await client.video.findMany({
        where: {
          id: {
            in: videoIds,
          },
        },
        select: {
          id: true,
          createdAt: true,
          title: true,
          source: true,
          processing: true,
          projectId: true,
          User: {
            select: {
              firstname: true,
              lastname: true,
              image: true,
            },
          },
          Folder: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

      if (video && video.length > 0) {
        return { status: 200, data: video };
      }
      return { status: 200, data: [] };
    } catch (error: any) {
      // If we get a permission error, just return an empty array
      if (error.details?.applicationError?.code === "WDE0027") {
        return { status: 200, data: [] };
      }
      throw error;
    }
  } catch (error) {
    console.log(error);
    return { status: 200, data: [] };
  }
};

export const howToPost = async () => {
  try {
    const response = await axios.get(process.env.CLOUD_WAYS_POST as string);
    if (response.data) {
      return {
        title: response.data[0].title.rendered,
        content: response.data[0].content.rendered,
      };
    }
  } catch (error) {
    return { status: 400 };
  }
};

export const getFolderVideos = async (folderId: string) => {
  console.log(`Fetching videos for folder: ${folderId}`);
  if (!folderId) {
    console.error("getFolderVideos: folderId is required");
    return { status: 400, message: "Folder ID is required" };
  }

  // TODO: Add authorization checks if necessary - can the current user access this folder?

  try {
    const videos = await client.video.findMany({
      where: {
        folderId: folderId,
        // Add other conditions like 'deleted: false' if applicable
      },
      include: {
        User: true, // Include user data if needed by the video card
      },
      orderBy: {
        createdAt: "desc", // Or your desired order
      },
    });

    console.log(`Found ${videos.length} videos in folder ${folderId}`);
    return { status: 200, data: videos };
  } catch (error) {
    console.error(`Error fetching videos for folder ${folderId}:`, error);
    return { status: 500, message: "Failed to fetch videos for the folder" };
  }
};

export const getWorkspaceProjects = async (workspaceId: string) => {
  console.log(`Fetching projects for workspace: ${workspaceId}`);
  if (!workspaceId) {
    console.error("getWorkspaceProjects: workspaceId is required");
    return { status: 400, message: "Workspace ID is required" };
  }

  // TODO: Add authorization checks - can user view this workspace?

  try {
    const projects = await client.project.findMany({
      where: {
        workspaceId: workspaceId,
      },
      orderBy: {
        createdAt: "desc",
      },
      // Select only needed fields if applicable
      // select: { id: true, name: true }
    });
    console.log(
      `Found ${projects.length} projects in workspace ${workspaceId}`
    );
    return { status: 200, data: projects };
  } catch (error) {
    console.error(
      `Error fetching projects for workspace ${workspaceId}:`,
      error
    );
    return { status: 500, message: "Failed to fetch projects" };
  }
};

export const getProjectTasks = async (
  projectId: string
): Promise<TaskWithUser[]> => {
  console.log(`Fetching tasks for project: ${projectId}`);
  if (!projectId) {
    console.error("getProjectTasks: projectId is required");
    throw new Error("Project ID is required");
  }

  // TODO: Add authorization checks if necessary

  try {
    const tasks = await prisma.task.findMany({
      where: {
        projectId: projectId,
      },
      include: {
        User: true,
        // TODO: Check if assignees relation needs to be included based on TaskWithUser type
      },
      // Correct orderBy format: Array of objects
      orderBy: [{ status: "asc" }, { order: "asc" }, { createdAt: "desc" }],
    });

    console.log(`Found ${tasks.length} tasks for project ${projectId}`);
    // Type assertion might still be needed if Prisma's inferred type doesn't exactly match
    return tasks as TaskWithUser[];
  } catch (error) {
    console.error(`Error fetching tasks for project ${projectId}:`, error);
    // Log the original error for detailed debugging
    console.error("Underlying Prisma Error:", error);
    // Re-throw the generic error so useQuery can catch it
    throw new Error("Failed to fetch tasks for the project");
  }
};
