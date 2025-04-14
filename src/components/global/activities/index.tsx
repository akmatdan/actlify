"use client";
import CommentForm from "@/components/forms/comment-form";
import React from "react";
import CommentCard from "../comment-card";
import { useQueryData } from "@/hooks/useQueryData";
import { getVideoComments } from "@/actions/user";
import { VideoCommentProps } from "@/types/index.type";
import { MessageCircle, Loader2 } from "lucide-react";
import { User as PrismaUser } from "@prisma/client";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

type Props = {
  author: string;
  videoId: string;
  currentUser: PrismaUser;
};

const Activities = ({ author, videoId, currentUser }: Props) => {
  // Log the received currentUser object to check its properties
  console.log("[Activities] Received currentUser:", currentUser);

  const { data, isLoading } = useQueryData(["video-comments", videoId], () =>
    getVideoComments(videoId)
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <p className="ml-2 text-muted-foreground">Loading comments...</p>
      </div>
    );
  }

  const safeData = (data || { data: [] }) as VideoCommentProps;
  const comments: VideoCommentProps["data"] = safeData.data || [];
  const commentCount = comments.length;

  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex items-center gap-x-2 mb-2">
        <span className="text-[#BDBDBD] font-medium">
          {commentCount} Comments
        </span>
      </div>

      <div className="flex flex-col gap-y-6">
        {/* Comment Form Section - Show current user avatar and name */}
        <div className="flex gap-x-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {currentUser.image ? (
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={currentUser.image}
                  alt={currentUser.firstname ?? "User"}
                />
              </Avatar>
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#2b2b2b] flex items-center justify-center text-[#BDBDBD] text-sm uppercase">
                {currentUser.firstname ? currentUser.firstname[0] : "U"}
              </div>
            )}
          </div>
          {/* Name and Form */}
          <div className="flex-1 flex flex-col gap-y-1">
            {/* User Name */}
            <span className="text-[#BDBDBD] text-sm font-medium">
              {currentUser.firstname} {currentUser.lastname}
            </span>
            {/* Comment Form */}
            <CommentForm
              author={`${currentUser.firstname || ""} ${
                currentUser.lastname || ""
              }`.trim()}
              videoId={videoId}
            />
          </div>
        </div>

        <div className="flex flex-col gap-y-6 mt-2">
          {comments.map((comment) => (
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
          {commentCount === 0 && (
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
