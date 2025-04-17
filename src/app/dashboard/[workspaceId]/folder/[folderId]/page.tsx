import {
  getAllUserVideos,
  getFolderInfo,
  getFolderVideos,
} from "@/actions/workspace";
import FolderInfo from "@/components/global/folders/forlder-info";
import Videos from "@/components/global/videos";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React from "react";

type Props = {
  params: {
    folderId: string;
    workspaceId: string;
    projectId: string;
  };
};

const page = async ({
  params: { folderId, workspaceId, projectId },
}: Props) => {
  const query = new QueryClient();
  await query.prefetchQuery({
    queryKey: ["folder-videos", folderId],
    queryFn: () => getFolderVideos(folderId),
  });

  await query.prefetchQuery({
    queryKey: ["folder-info", folderId],
    queryFn: () => getFolderInfo(folderId),
  });

  return (
    <HydrationBoundary state={dehydrate(query)}>
      <FolderInfo folderId={folderId} />
      <Videos
        workspaceId={workspaceId}
        folderId={folderId}
        projectId={projectId}
      />
    </HydrationBoundary>
  );
};

export default page;
