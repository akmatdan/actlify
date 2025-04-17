"use client";
import { getAllUserVideos, getFolderVideos } from "@/actions/workspace";
import VideoRecorderDuotone from "@/components/icons/video-recorder-duotone";
import { useQueryData } from "@/hooks/useQueryData";
import { cn } from "@/lib/utils";
import { VideosProps } from "@/types/index.type";
import React from "react";
import VideoCard from "./video-card";
import { useSocket } from "@/lib/socket";

type Props = {
  workspaceId: string;
  folderId?: string | null;
  projectId: string;
};

const Videos = ({ folderId, projectId, workspaceId }: Props) => {
  const { isConnected } = useSocket();

  const queryKey = folderId
    ? ["folder-videos", folderId]
    : ["project-videos", projectId];

  const queryFn = folderId
    ? () => getFolderVideos(folderId)
    : () => getAllUserVideos(projectId);

  const { data: videoDataResult, isLoading } = useQueryData(queryKey, queryFn, {
    refetchInterval: !isConnected ? 5001 : undefined,
  });

  const { status: videosStatus, data: videos } = (videoDataResult || {
    status: 0,
    data: [],
  }) as VideosProps;

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 mt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <VideoRecorderDuotone />
            <h2 className="text-[#BdBdBd] text-xl">Videos</h2>
          </div>
        </div>
        <div className="flex items-center justify-center p-8">
          <p className="text-[#BDBDBD]">Loading videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 mt-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <VideoRecorderDuotone />
          <h2 className="text-[#BdBdBd] text-xl">Videos</h2>
        </div>
      </div>
      <section
        className={cn(
          videosStatus !== 200 || !videos || videos.length === 0
            ? "flex items-center justify-center p-8"
            : "grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
        )}
      >
        {videosStatus === 200 && videos && videos.length > 0 ? (
          videos.map((video) => (
            <VideoCard key={video.id} workspaceId={workspaceId} {...video} />
          ))
        ) : (
          <p className="text-[#BDBDBD]">
            {folderId
              ? "No videos in this folder"
              : "No videos in this project"}
          </p>
        )}
      </section>
    </div>
  );
};

export default Videos;
