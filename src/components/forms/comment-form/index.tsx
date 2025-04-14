"use client";
import FormGenerator from "@/components/global/form-generator";
import Loader from "@/components/global/loader";
import { Button } from "@/components/ui/button";
import { useVideoComment } from "@/hooks/useVideo";
import React, { useState } from "react";

type Props = {
  videoId: string;
  commentId?: string;
  author: string;
  close?: () => void;
};

const CommentForm = ({ author, videoId, close, commentId }: Props) => {
  const { errors, isPending, onFormSubmit, register } = useVideoComment(
    videoId,
    commentId
  );
  const [isFocused, setIsFocused] = useState(false);

  return (
    <form className="relative w-full" onSubmit={onFormSubmit}>
      <div
        className="relative"
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsFocused(false);
          }
        }}
      >
        <FormGenerator
          register={register}
          errors={errors}
          placeholder={`Write a comment...`}
          name="comment"
          inputType="textarea"
          className="bg-transparent w-full border-b border-[#2D2D2D] hover:border-white focus:border-white transition-colors text-[#BDBDBD] placeholder:text-[#707070] resize-none min-h-[40px] py-2 focus:outline-none"
          lines={1}
          type="text"
        />
        {isFocused && (
          <div className="flex justify-end gap-x-2 mt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setIsFocused(false);
              }}
              className="bg-transparent hover:bg-[#252525] text-[#BDBDBD] text-sm font-medium px-4 py-2 rounded-full"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-[#a22fe0] hover:bg-[#8f29c5] text-white text-sm font-medium px-4 py-2 rounded-full disabled:opacity-50"
            >
              <Loader state={isPending}>
                {commentId ? "Reply" : "Comment"}
              </Loader>
            </Button>
          </div>
        )}
      </div>
    </form>
  );
};

export default CommentForm;
