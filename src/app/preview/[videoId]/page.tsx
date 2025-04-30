import { getUserProfile, getVideoComments } from "@/actions/user";
import { getPreviewVideo } from "@/actions/workspace";
import VideoPreview from "@/components/global/videos/preview";
import { client } from "@/lib/prisma"; // Import Prisma client

import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React from "react";

type Props = {
  params: {
    videoId: string;
  };
};

const VideoPage = async ({ params: { videoId } }: Props) => {
  const query = new QueryClient();

  // Fetch video data directly to get IDs
  // Adjust based on the actual return type of getPreviewVideo
  // Assuming it returns an object like { status: number, data: Video | null, ... }
  const previewData = await getPreviewVideo(videoId);
  console.log("Preview Page - Fetched previewData:", previewData);

  // Safely access the video data based on the likely structure
  const video = previewData?.status === 200 ? previewData.data : null;

  if (!video) {
    // Handle case where video is not found or there was an error
    console.error(
      "Video not found or error fetching preview data:",
      previewData
    );
    return <div>Video not found or error loading data.</div>;
  }

  const projectId = video.projectId;

  // Fetch Project data to get workspaceId
  const project = await client.project.findUnique({
    where: { id: projectId },
    select: { workspaceId: true },
  });

  if (!project || !project.workspaceId) {
    console.error(
      "Project not found or workspaceId missing for projectId:",
      projectId
    );
    return <div>Error loading project data.</div>;
  }
  console.log("Preview Page - Fetched project:", project);

  const workspaceId = project.workspaceId;

  // Prefetching for client-side hydration (optional but good practice)
  await query.prefetchQuery({
    queryKey: ["preview-video", videoId], // Use a more specific query key
    queryFn: () => previewData, // Pass the already fetched data
    initialData: previewData, // Provide initial data
  });
  await query.prefetchQuery({
    queryKey: ["user-profile"],
    queryFn: getUserProfile,
  });
  await query.prefetchQuery({
    queryKey: ["video-comments", videoId], // Use a more specific query key
    queryFn: () => getVideoComments(videoId),
  });

  return (
    <HydrationBoundary state={dehydrate(query)}>
      <div className="container mx-auto px-4 lg:px-6 max-w-screen-2xl">
        <VideoPreview
          videoId={videoId}
          projectId={projectId} // Pass projectId
          workspaceId={workspaceId} // Pass workspaceId
        />
      </div>
    </HydrationBoundary>
  );
};

export default VideoPage;
