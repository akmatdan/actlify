"use client";
import { getPreviewVideo, sendEmailForFirstView } from "@/actions/workspace";
import { useQueryData } from "@/hooks/useQueryData";
import { VideoProps } from "@/types/index.type";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import CopyLink from "../copy-link";
import RichLink from "../rich-link";
import { truncateString } from "@/lib/utils";
import { Download } from "lucide-react";
import TabMenu from "../../tabs";
import AiTools from "../../ai-tools";
import VideoTranscript from "../../video-transcript";
import { TabsContent } from "@/components/ui/tabs";
import Activities from "../../activities";
import EditVideo from "../edit";
import PaymentButton from "../../payment-button";
import { StarsIcon, FileTextIcon, Pencil, Bot } from "lucide-react";

type Props = {
  videoId: string;
};

const VideoPreview = ({ videoId }: Props) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("AI Tools");

  const { data } = useQueryData(["preview-video"], () =>
    getPreviewVideo(videoId)
  );

  const notifyFirstView = async () => await sendEmailForFirstView(videoId);

  const { data: video, status, author } = data as VideoProps;
  if (status !== 200 || !video) router.push("/");

  const daysAgo = video?.createdAt
    ? Math.floor(
        (new Date().getTime() - new Date(video.createdAt).getTime()) /
          (24 * 60 * 60 * 1000)
      )
    : 0;

  useEffect(() => {
    if (video?.views === 0) {
      notifyFirstView();
    }
    return () => {
      notifyFirstView();
    };
  }, [video?.views]);

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-4xl font-bold">{video.title}</h2>
          <div className="flex items-center gap-x-2 mt-1">
            <p className="text-[#9D9D9D] capitalize">
              {video.User?.firstname} {video.User?.lastname}
            </p>
            <p className="text-[#707070]">
              {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-x-2">
          {author && (
            <EditVideo
              videoId={videoId}
              title={video.title as string}
              description={video.description as string}
            />
          )}
        </div>
      </div>

      <video
        preload="metadata"
        className="w-full aspect-video opacity-50 rounded-xl"
        controls
      >
        <source
          src={`${process.env.NEXT_PUBLIC_CLOUD_FRONT_STREAM_URL}/${video.source}#1`}
        />
      </video>
      <div className="flex justify-between items-center">
        <div className="text-[#9D9D9D] text-sm">
          {video.views === 0 ? "No views" : `${video.views} views`}
        </div>
        <div className="flex items-center gap-x-3">
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] px-4 py-2 text-sm text-[#9D9D9D]">
            Copy Link
          </button>
          <button className="rounded-full bg-white hover:bg-gray-100 px-4 py-2 text-sm text-black">
            Get Embedded Code
          </button>
          <button className="rounded-full bg-[#1D1D1D] hover:bg-[#252525] p-2">
            <Download className="w-5 h-5 text-[#9D9D9D]" />
          </button>
        </div>
      </div>

      {video.description && (
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[#BDBDBD] text-xl font-semibold">Description</p>
            {author && (
              <EditVideo
                videoId={videoId}
                title={video.title as string}
                description={video.description as string}
              />
            )}
          </div>
          <p className="text-[#9D9D9D] text-base">
            {video.status === "processing"
              ? "AI is analyzing your video to generate title and description..."
              : video.description}
          </p>
        </div>
      )}

      <AiTools
        plan={video.User?.subscription?.plan || "FREE"}
        trial={video.User?.trial || false}
        videoId={videoId}
        author={`${video.User?.firstname || "Anonymous"} ${
          video.User?.lastname || ""
        }`}
        workspaceId={video.User?.workspaceId || ""}
      />
    </div>
  );
};

export default VideoPreview;
