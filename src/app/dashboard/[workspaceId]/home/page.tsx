import { getWixContent, howToPost } from "@/actions/workspace";
import HowToPost from "@/components/global/how-to-post";
import VideoCard from "@/components/global/videos/video-card";
import React from "react";

type Props = {
  params: { workspaceId: string };
};

const Home = async ({ params }: Props) => {
  const videos = await getWixContent();
  const post = await howToPost();
  const { workspaceId } = params;

  return (
    <div className="flex items-center justify-center flex-col gap-2">
      <h1 className="text-2xl font-bold">A Message From The Opal Team</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:w-1/2">
        {videos.data && videos.data.length > 0 ? (
          videos.data.map((video) => (
            <VideoCard key={video.id} {...video} workspaceId={workspaceId} />
          ))
        ) : (
          <div className="text-center justify-center items-center text-gray-500">
            No videos available at the moment.
          </div>
        )}
        <HowToPost title={post?.title} html={post?.content} />
      </div>
    </div>
  );
};

export default Home;
