"use client";
import FolderDuotone from "@/components/icons/folder-duotone";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import Folder from "./folder";
import { useQueryData } from "@/hooks/useQueryData";
import { getWorkspaceFolders } from "@/actions/workspace";
import { useMutationDataState } from "@/hooks/useMutationData";
import { useDispatch } from "react-redux";
import { FOLDERS } from "@/redux/slices/folders";
import { Skeleton } from "@/components/ui/skeleton";

type Props = {
  workspaceId: string;
};

interface FolderData {
  id: string;
  name: string;
  createdAt: Date;
  workSpaceId: string | null;
  _count: {
    videos: number;
  };
}

interface FoldersQueryResult {
  status: number;
  data: FolderData[] | null;
  message?: string;
}

// TODO: Add a loading state and fix Fetching Folders after creating a folder
const Folders = ({ workspaceId }: Props) => {
  const dispatch = useDispatch();

  const {
    data: queryResultRaw,
    isLoading,
    error,
  } = useQueryData(["workspace-folders", workspaceId], () =>
    getWorkspaceFolders(workspaceId)
  );

  const queryResult = queryResultRaw as FoldersQueryResult | undefined;

  const { latestVariables } = useMutationDataState(["create-folder"]);

  useEffect(() => {
    if (queryResult && queryResult.status === 200 && queryResult.data) {
      if (Array.isArray(queryResult.data)) {
        dispatch(FOLDERS({ folders: queryResult.data }));
      }
    }
  }, [queryResult, dispatch]);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center  justify-between">
          <div className="flex items-center gap-4">
            <FolderDuotone />
            <h2 className="text-[#BDBDBD] text-xl"> Folders</h2>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-[#BDBDBD]">See all</p>
            <ArrowRight color="#707070" />
          </div>
        </div>
        <div className="flex items-center gap-4 overflow-x-auto w-full">
          <Skeleton className="h-[100px] w-[200px] rounded-lg" />
          <Skeleton className="h-[100px] w-[200px] rounded-lg" />
          <Skeleton className="h-[100px] w-[200px] rounded-lg" />
        </div>
      </div>
    );
  }

  if (
    error ||
    !queryResult ||
    queryResult.status !== 200 ||
    !queryResult.data ||
    !Array.isArray(queryResult.data)
  ) {
    console.error("Failed to load folders:", error || queryResult);
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center  justify-between">
          <div className="flex items-center gap-4">
            <FolderDuotone />
            <h2 className="text-[#BDBDBD] text-xl"> Folders</h2>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-[#BDBDBD]">See all</p>
            <ArrowRight color="#707070" />
          </div>
        </div>
        <div className="text-center text-muted-foreground p-4">
          Error loading folders.
        </div>
      </div>
    );
  }

  const folders = queryResult.data;

  return (
    <div className="flex flex-col gap-4" suppressHydrationWarning>
      <div className="flex items-center  justify-between">
        <div className="flex items-center gap-4">
          <FolderDuotone />
          <h2 className="text-[#BdBdBd] text-xl"> Folders</h2>
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
          <p className="text-[#BDBDBD]">See all</p>
          <ArrowRight color="#707070" />
        </div>
      </div>
      <div
        className={cn(
          folders.length === 0 && !latestVariables && "justify-center",
          "flex items-center gap-4 overflow-x-auto w-full"
        )}
      >
        {latestVariables && latestVariables.status === "pending" && (
          <Folder
            name={latestVariables.variables.name}
            id={latestVariables.variables.id}
            optimistic
          />
        )}
        {folders.map((folder) => (
          <Folder
            name={folder.name}
            count={folder._count.videos}
            id={folder.id}
            key={folder.id}
          />
        ))}
        {folders.length === 0 &&
          (!latestVariables || latestVariables.status !== "pending") && (
            <p className="text-neutral-300 p-4">No folders created yet.</p>
          )}
      </div>
    </div>
  );
};

export default Folders;
