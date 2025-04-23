import { createCommentSchema } from "@/components/forms/comment-form/schema";
import { useMutationData } from "./useMutationData";
import { useQueryData } from "@/hooks/useQueryData";
import useZodForm from "./useZodForm";
import { createCommentAndReply, getUserProfile } from "@/actions/user";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useVideoComment = (videoId: string, commentId?: string) => {
  const queryClient = useQueryClient();
  const { data } = useQueryData(["user-profile"], getUserProfile);

  const { status, data: user } = data as {
    status: number;
    data: { id: string; image: string };
  };

  const handleSuccess = () => {
    console.log("[useVideoComment] handleSuccess callback triggered.");
    queryClient
      .invalidateQueries({ queryKey: ["video-comments", videoId] })
      .then(() => {
        console.log("[useVideoComment] Query invalidated successfully.");
        reset?.();
      })
      .catch((err) => {
        console.error("[useVideoComment] Error invalidating query:", err);
        reset?.();
      });
  };

  const { isPending, mutate } = useMutationData(
    ["new-comment"],
    (formData: { comment: string }) => {
      if (!user?.id) {
        toast.error("User not identified. Cannot post comment.");
        throw new Error("User ID not available");
      }
      return createCommentAndReply(
        user.id,
        formData.comment,
        videoId,
        commentId
      );
    },
    "video-comments",
    handleSuccess
  );

  const { register, onFormSubmit, errors, reset } = useZodForm(
    createCommentSchema,
    mutate
  );
  return { register, errors, onFormSubmit, isPending };
};
