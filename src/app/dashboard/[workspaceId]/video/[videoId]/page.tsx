import { getUserProfile, getVideoComments } from "@/actions/user";
import { getPreviewVideo } from "@/actions/workspace";
import VideoPreview from "@/components/global/videos/preview";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";
import getQueryClient from "@/lib/get-query-client";

type Props = {
  params: {
    videoId: string;
  };
};

const VideoPage = async ({ params: { videoId } }: Props) => {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["preview-video", videoId],
    queryFn: () => getPreviewVideo(videoId),
  });

  await queryClient.prefetchQuery({
    queryKey: ["user-profile"],
    queryFn: getUserProfile,
  });

  await queryClient.prefetchQuery({
    queryKey: ["video-comments", videoId],
    queryFn: () => getVideoComments(videoId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <VideoPreview videoId={videoId} />
    </HydrationBoundary>
  );
};

export default VideoPage;
