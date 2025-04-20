"use client";
import { getAllUserVideos, getFolderVideos } from "@/actions/workspace";
import VideoRecorderDuotone from "@/components/icons/video-recorder-duotone";
import { useQueryData } from "@/hooks/useQueryData";
import { cn } from "@/lib/utils";
import { VideosProps } from "@/types/index.type";
import React, { useEffect } from "react";
import VideoCard from "./video-card";
import { useSocket } from "@/lib/socket";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
  workspaceId: string;
  folderId?: string | null;
  projectId: string;
};

type VideoData = {
  User: {
    firstname: string | null;
    lastname: string | null;
    image: string | null;
  } | null;
  id: string;
  Folder: {
    id: string;
    name: string;
  } | null;
  createdAt: Date;
  title: string | null;
  source: string;
  projectId: string;
  processing: boolean;
};

type VideoDataResult = {
  status: number;
  data: VideoData[];
} | null;

const Videos = ({ folderId, projectId, workspaceId }: Props) => {
  const { isConnected, socket, videoStates } = useSocket();
  const queryClient = useQueryClient();

  const queryKey = folderId
    ? ["folder-videos", folderId]
    : ["project-videos", projectId];

  const queryFn = folderId
    ? () => getFolderVideos(folderId)
    : () => getAllUserVideos(projectId);

  const { data: videoDataResult, isLoading } = useQueryData(queryKey, queryFn, {
    refetchInterval: !isConnected ? 5000 : false,
  });

  // Handle socket events for real-time updates
  useEffect(() => {
    if (!socket) return;

    const handleVideoUpdate = () => {
      console.log("Invalidating video queries due to update");
      queryClient.invalidateQueries({ queryKey: queryKey });
    };

    // Listen to all relevant video events
    const events = [
      "video:created",
      "video-created",
      "upload-success",
      "video-updated",
      "transcription-skipped",
    ];

    events.forEach((event) => {
      socket.on(event, handleVideoUpdate);
    });

    return () => {
      events.forEach((event) => {
        socket.off(event, handleVideoUpdate);
      });
    };
  }, [socket, queryClient, queryKey]);

  // Get current data from query client
  const currentData = queryClient.getQueryData(queryKey) as VideoDataResult;

  // Merge current data with socket states for real-time status
  const mergedVideos =
    currentData?.data?.map((video: VideoData) => {
      const socketState = videoStates[video.id];
      let finalProcessingState = video.processing; // Start with DB state

      if (finalProcessingState && socketState) {
        // If DB says processing, refine with socket status if available
        finalProcessingState =
          socketState.status !== "complete" && socketState.status !== "failed";
      } else if (!finalProcessingState) {
        // If DB says not processing, it's definitely not processing, regardless of socket state.
        finalProcessingState = false;
      }
      // If DB says processing but no socket state, keep finalProcessingState as true (from video.processing)

      return {
        ...video,
        processing: finalProcessingState, // Use the calculated state
      };
    }) || [];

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

  const { status: videosStatus = 200, data: videos = mergedVideos } =
    (videoDataResult || {}) as { status: number; data: VideoData[] };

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
          videos.map((video: VideoData) => (
            <VideoCard
              key={video.id}
              workspaceId={workspaceId}
              {...video}
              processing={video.processing}
            />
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
