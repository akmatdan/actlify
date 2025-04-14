"use server";

import { client } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { sendEmail } from "./user";
import { createClient, OAuthStrategy } from "@wix/sdk";
import { items } from "@wix/data";
import axios from "axios";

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
  try {
    const isFolders = await client.folder.findMany({
      where: {
        workSpaceId,
      },
      include: {
        _count: {
          select: {
            videos: true,
          },
        },
      },
    });
    if (isFolders && isFolders.length > 0) {
      return { status: 200, data: isFolders };
    }
    return { status: 404, data: [] };
  } catch (error) {
    return { status: 403, data: [] };
  }
};

export const getAllUserVideos = async (workSpaceId: string) => {
  try {
    const user = await currentUser();
    if (!user) return { status: 404, data: [] };

    // Fetch projects within the workspace first
    const projectsInWorkspace = await client.project.findMany({
      where: { workspaceId: workSpaceId },
      select: { id: true },
    });

    const projectIds = projectsInWorkspace.map((p) => p.id);

    if (projectIds.length === 0) {
      return { status: 200, data: [] }; // Return empty if no projects
    }

    const videos = await client.video.findMany({
      where: {
        projectId: { in: projectIds }, // Fetch videos belonging to projects in this workspace
      },
      select: {
        id: true,
        title: true,
        description: true,
        createdAt: true,
        source: true,
        processing: true,
        projectId: true,
        Folder: {
          select: {
            id: true,
            name: true,
          },
        },
        User: {
          select: {
            firstname: true,
            lastname: true,
            image: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    if (videos && videos.length > 0) {
      return { status: 200, data: videos };
    }

    return { status: 404 };
  } catch (error) {
    return { status: 400 };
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
            email: true,
            firstname: true,
            lastname: true,
            clerkid: true,
            image: true,
            createdAt: true,
            firstView: true,
            subscription: {
              select: {
                plan: true,
              },
            },
            analyticsUsage: true,
            trial: true,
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
