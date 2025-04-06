"use client";
import CommentForm from "@/components/forms/comment-form";
import React from "react";
import CommentCard from "../comment-card";
import { useQueryData } from "@/hooks/useQueryData";
import { getVideoComments } from "@/actions/user";
import { VideoCommentProps } from "@/types/index.type";
import { MessageCircle } from "lucide-react";

type Props = {
  author: string;
  videoId: string;
};

const Activities = ({ author, videoId }: Props) => {
  const { data } = useQueryData(["video-comments"], () =>
    getVideoComments(videoId)
  );

  const { data: comments } = data as VideoCommentProps;
  const commentCount = comments?.length || 0;

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex items-center gap-x-2 mb-2">
        <span className="text-[#BDBDBD] font-medium">
          {commentCount} Comments
        </span>
      </div>

      <div className="flex flex-col gap-y-6">
        <div className="flex gap-x-4">
          <div className="w-8 h-8 rounded-full bg-[#2b2b2b] flex items-center justify-center text-[#BDBDBD] text-sm uppercase">
            {author[0]}
          </div>
          <div className="flex-1">
            <CommentForm author={author} videoId={videoId} />
          </div>
        </div>

        <div className="flex flex-col gap-y-6 mt-2">
          {comments?.map((comment) => (
            <CommentCard
              comment={comment.comment}
              key={comment.id}
              author={{
                image: comment.User?.image!,
                firstname: comment.User?.firstname!,
                lastname: comment.User?.lastname!,
              }}
              videoId={videoId}
              reply={comment.reply}
              commentId={comment.id}
              createdAt={comment.createdAt}
            />
          ))}
          {(!comments || comments.length === 0) && (
            <div className="flex flex-col items-center justify-center gap-y-3 py-8">
              <MessageCircle className="w-12 h-12 text-[#707070]" />
              <p className="text-[#707070] text-sm">
                No comments yet. Be the first to comment!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Activities;
