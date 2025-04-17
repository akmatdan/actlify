"use client";
import { getFolderInfo } from "@/actions/workspace";
import { useQueryData } from "@/hooks/useQueryData";
import React from "react";

type Props = {
  folderId: string;
};

interface FolderData {
  name: string;
  _count?: { videos: number };
}

interface QueryResult {
  status: number;
  data: FolderData | null;
  message?: string;
}

const FolderInfo = ({ folderId }: Props) => {
  const { data, isLoading, error } = useQueryData(
    ["folder-info", folderId],
    () => getFolderInfo(folderId)
  );

  if (isLoading) {
    return (
      <div className="flex items-center">
        <h2 className="text-[#BdBdBd] text-2xl animate-pulse">Loading...</h2>
      </div>
    );
  }

  if (
    error ||
    !data ||
    typeof data !== "object" ||
    !("status" in data) ||
    data.status !== 200 ||
    !("data" in data) ||
    !data.data
  ) {
    console.error("Failed to load folder info:", error || data);
    return (
      <div className="flex items-center">
        <h2 className="text-red-500 text-xl">Error loading folder name</h2>
      </div>
    );
  }

  const folder = data.data as FolderData;

  return (
    <div className="flex items-center">
      <h2 className="text-[#BdBdBd] text-2xl">{folder.name}</h2>
    </div>
  );
};

export default FolderInfo;
