import { getNotifications } from "@/actions/user";
import {
  getAllUserVideos,
  getWorkspaceFolders,
  getWorkSpaces,
  getWorkspaceProjects,
} from "@/actions/workspace";
import CreateForlders from "@/components/global/create-folders";
import CreateWorkspace from "@/components/global/create-workspace";
import Folders from "@/components/global/folders";
import Videos from "@/components/global/videos";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

import React from "react";

type Props = {
  params: { workspaceId: string };
};

const Page = async ({ params: { workspaceId } }: Props) => {
  const query = new QueryClient();

  const projectsResult = await getWorkspaceProjects(workspaceId);
  const currentProjectId = projectsResult?.data?.[0]?.id;

  await query.prefetchQuery({
    queryKey: ["workspace-folders", workspaceId],
    queryFn: () => getWorkspaceFolders(workspaceId),
  });

  if (currentProjectId) {
    await query.prefetchQuery({
      queryKey: ["project-videos", currentProjectId],
      queryFn: () => getAllUserVideos(currentProjectId),
    });
  } else {
    console.warn(
      `No projects found for workspace ${workspaceId}, cannot prefetch videos.`
    );
    query.setQueryData(["project-videos", undefined], {
      status: 200,
      data: [],
    });
  }

  return (
    <HydrationBoundary state={dehydrate(query)}>
      <div>
        <Tabs defaultValue="videos" className="mt-6">
          <div className="flex w-full justify-between items-center">
            <TabsList className="bg-transparent gap-2 pl-0">
              <TabsTrigger
                className="p-[13px] px-6 rounded-full data-[state=active]:bg-[#252525]"
                value="videos"
              >
                Videos
              </TabsTrigger>
              <TabsTrigger
                value="archive"
                className="p-[13px] px-6 rounded-full data-[state=active]:bg-[#252525]"
              >
                Archive
              </TabsTrigger>
            </TabsList>
            <div className="flex gap-x-3">
              <CreateWorkspace />
              <CreateForlders workspaceId={workspaceId} />
            </div>
          </div>
          <section className="py-9">
            <TabsContent value="videos">
              <Folders workspaceId={workspaceId} />
              {currentProjectId && (
                <Videos
                  workspaceId={workspaceId}
                  projectId={currentProjectId}
                />
              )}
            </TabsContent>
            <TabsContent value="archive">
              <div className="text-center text-muted-foreground">
                Archive view not implemented.
              </div>
            </TabsContent>
          </section>
        </Tabs>
      </div>
    </HydrationBoundary>
  );
};

export default Page;
