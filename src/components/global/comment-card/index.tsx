"use client";
import CommentForm from "@/components/forms/comment-form";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CommentRepliesProps } from "@/types/index.type";
import { ThumbsUp, ThumbsDown, MessageCircle } from "lucide-react";
import React, { useState } from "react";

type Props = {
  comment: string;
  author: { image: string; firstname: string; lastname: string };
  videoId: string;
  commentId?: string;
  reply: CommentRepliesProps[];
  isReply?: boolean;
  createdAt: Date;
};

const CommentCard = ({
  author,
  comment,
  reply,
  videoId,
  commentId,
  isReply,
  createdAt,
}: Props) => {
  const [onReply, setOnReply] = useState<boolean>(false);
  const [showReplies, setShowReplies] = useState<boolean>(false);
  const daysAgo = Math.floor(
    (new Date().getTime() - createdAt.getTime()) / (24 * 60 * 60 * 1000)
  );

  return (
    <Card
      className={`overflow-hidden border bg-card/50 ${isReply ? "ml-12" : ""}`}
    >
      <CardContent className="p-4 flex gap-x-4">
        <div className="flex-shrink-0 pt-1">
          {author.image ? (
            <Avatar className="w-8 h-8">
              <AvatarImage src={author.image} alt={author.firstname} />
            </Avatar>
          ) : (
            <div className="w-8 h-8 rounded-full bg-[#2b2b2b] flex items-center justify-center text-[#BDBDBD] text-sm uppercase">
              {author.firstname[0]}
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-x-2">
            <span className="text-[#BDBDBD] text-sm font-medium">
              {author.firstname} {author.lastname}
            </span>
            <span className="text-[#707070] text-sm">
              {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
            </span>
          </div>

          <p className="text-[#BDBDBD] mt-1">{comment}</p>

          <div className="flex items-center gap-x-4 mt-2">
            <button className="flex items-center gap-x-1 text-[#707070] hover:text-[#BDBDBD]">
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-x-1 text-[#707070] hover:text-[#BDBDBD]">
              <ThumbsDown className="w-4 h-4" />
            </button>
            {!isReply && (
              <Button
                onClick={() => setOnReply(!onReply)}
                className="text-sm bg-transparent hover:bg-[#252525] text-[#707070] hover:text-[#BDBDBD] px-3 py-1.5 rounded-full"
              >
                <MessageCircle className="w-4 h-4 mr-1" />
                Reply
              </Button>
            )}
          </div>

          {onReply && (
            <div className="mt-4">
              <CommentForm
                close={() => setOnReply(false)}
                videoId={videoId}
                commentId={commentId}
                author={author.firstname + " " + author.lastname}
              />
            </div>
          )}

          {!isReply && reply.length > 0 && (
            <div className="mt-4">
              <Button
                onClick={() => setShowReplies(!showReplies)}
                className="text-sm bg-transparent hover:bg-[#252525] text-[#a22fe0] px-3 py-1.5 rounded-full flex items-center gap-x-2"
              >
                {showReplies ? "Hide" : "Show"} {reply.length}{" "}
                {reply.length === 1 ? "reply" : "replies"}
              </Button>

              {showReplies && (
                <div className="mt-4 flex flex-col gap-y-6">
                  {reply.map((r) => (
                    <CommentCard
                      isReply
                      reply={[]}
                      comment={r.comment}
                      commentId={r.commentId!}
                      videoId={videoId}
                      key={r.id}
                      author={{
                        image: r.User?.image!,
                        firstname: r.User?.firstname!,
                        lastname: r.User?.lastname!,
                      }}
                      createdAt={r.createdAt}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CommentCard;
