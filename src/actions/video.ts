"use server";

import { client as db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import {
  S3Client,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
// import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3"; // Uncomment if implementing S3 deletion

// Configure S3 client (ensure region and credentials are in env)
const s3Client = new S3Client({
  region: process.env.BUCKET_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY!,
    secretAccessKey: process.env.AWS_SECRET_KEY!,
  },
});

export const deleteVideo = async (videoId: string) => {
  const user = await currentUser();

  if (!user) {
    return { success: false, error: "Unauthorized: User not logged in." };
  }

  if (!videoId) {
    return { success: false, error: "Video ID is required." };
  }

  // Declare video variable here to be accessible in redirect
  let videoData: {
    projectId: string;
    Folder: { workSpaceId: string } | null;
  } | null = null;

  try {
    // 1. Find the video and verify ownership/permissions (optional but recommended)
    const video = await db.video.findUnique({
      where: {
        id: videoId,
        // Add check for userId if videos belong directly to users
        // OR check workspace/project membership if permissions are role-based
        // userId: user.id, // Example: Direct ownership check
      },
      select: {
        source: true, // Get the filename for S3 deletion
        projectId: true,
        Folder: { select: { workSpaceId: true } }, // Get workspace ID via folder
      },
    });

    if (!video) {
      return {
        success: false,
        error: "Video not found or you lack permissions.",
      };
    }

    // --- Add permission check here if needed ---
    // e.g., check if user is member of video.Folder.workspaceId

    // Store data needed for redirect *before* deleting
    videoData = {
      projectId: video.projectId,
      Folder: video.Folder ? { workSpaceId: video.Folder.workSpaceId } : null,
    };

    const workspaceId = videoData.Folder?.workSpaceId;
    const projectId = videoData.projectId;

    // 2. Delete related data first (adjust based on your schema relations)
    // Example: Deleting transcripts, tasks, comments
    // await db.transcript.deleteMany({ where: { videoId } });
    // await db.aiTask.deleteMany({ where: { videoId } });
    // await db.comment.deleteMany({ where: { videoId } });

    // 3. Delete the video record itself
    await db.video.delete({
      where: { id: videoId },
    });

    console.log(`Video record deleted from DB: ${videoId}`);

    // 4. (Optional) Delete from S3
    if (video.source) {
      try {
        console.log(`Attempting to delete from S3: ${video.source}`);
        // const deleteParams = {
        //   Bucket: process.env.BUCKET_NAME!,
        //   Key: video.source,
        // };
        // await s3.send(new DeleteObjectCommand(deleteParams));
        // console.log(`Successfully deleted from S3: ${video.source}`);

        // Placeholder: For now, just log the intent
        console.log(`[Placeholder] S3 deletion requested for: ${video.source}`);
      } catch (s3Error) {
        console.error(
          `Error deleting video from S3 (${video.source}):`,
          s3Error
        );
        // Decide if this should be a hard error or just logged
        // return { success: false, error: 'Failed to delete video file from storage.' };
      }
    }

    // 5. Revalidate paths to update caches
    if (workspaceId && projectId) {
      revalidatePath(`/dashboard/${workspaceId}/projects/${projectId}`);
      revalidatePath(`/dashboard/${workspaceId}`);
    }
    revalidatePath("/dashboard"); // Revalidate general dashboard too

    // 6. Redirect on success - NOW INSIDE the try block
    if (workspaceId && projectId) {
      redirect(`/dashboard/${workspaceId}/projects/${projectId}`);
    } else {
      // Fallback redirect if path info is missing (should ideally not happen)
      console.warn(
        `Redirecting to dashboard as fallback for deleted video ${videoId}`
      );
      redirect("/dashboard");
    }
  } catch (error) {
    console.error("Error deleting video:", error);
    return {
      success: false,
      error: "An error occurred during the video deletion process.",
    };
  }

  // This part is technically unreachable due to redirect, but satisfies type checking if redirect fails
  // It might be better to remove this return or handle the non-redirect case explicitly if needed.
  // For now, keep it to satisfy the function signature if the redirect somehow doesn't execute.
  // return { success: true, message: "Video deletion process completed." };
};

// --- NEW: Get Video Download URL Action ---
export const getVideoDownloadUrl = async (videoId: string) => {
  const user = await currentUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  if (!videoId) {
    return { success: false, error: "Video ID is required." };
  }

  try {
    const video = await db.video.findUnique({
      where: { id: videoId },
      // Optional: Add permission checks here if needed
      select: {
        source: true, // S3 Key (filename)
        title: true, // For filename suggestion
      },
    });

    if (!video || !video.source) {
      return { success: false, error: "Video source not found." };
    }

    // Generate a safe filename
    const safeFilename =
      (video.title || videoId).replace(/[^a-zA-Z0-9._-]/g, "_") + ".webm"; // Assuming webm, adjust if needed

    const command = new GetObjectCommand({
      Bucket: process.env.BUCKET_NAME!,
      Key: video.source,
      ResponseContentDisposition: `attachment; filename="${safeFilename}"`, // Prompt download with filename
    });

    // Generate presigned URL (expires in 1 hour, adjust as needed)
    const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

    return { success: true, url: url };
  } catch (error) {
    console.error("Error generating download URL for video:", videoId, error);
    return { success: false, error: "Failed to generate download link." };
  }
};
// --- END NEW ACTION ---
