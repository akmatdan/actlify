import { getUserProfile, getVideoComments } from "@/actions/user";
import { getPreviewVideo } from "@/actions/workspace";
import VideoPreview from "@/components/global/videos/preview";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";
import getQueryClient from "@/lib/get-query-client";
import { VideoResponse } from "@/types/index.type";

type Props = {
  params: {
    workspaceId: string;
    projectId: string;
    videoId: string;
  };
};

const VideoPage = async ({
  params: { workspaceId, projectId, videoId },
}: Props) => {
  const queryClient = getQueryClient();

  // Fetch video data (already prefetched)
  const videoQuery = await queryClient.fetchQuery<VideoResponse | undefined>({
    queryKey: ["preview-video", videoId],
    queryFn: () => getPreviewVideo(videoId), // Ensure this matches prefetch
  });

  await queryClient.prefetchQuery({
    queryKey: ["user-profile"],
    queryFn: getUserProfile,
  });

  await queryClient.prefetchQuery({
    queryKey: ["video-comments", videoId],
    queryFn: () => getVideoComments(videoId),
  });

  // Pass fetched video data to VideoPreview
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <VideoPreview
        videoId={videoId}
        initialVideoData={videoQuery}
        workspaceId={workspaceId}
        projectId={projectId}
      />
    </HydrationBoundary>
  );
};

export default VideoPage;

// Define the type for the video response (if not already defined/imported)
// This should match the return type of getPreviewVideo
