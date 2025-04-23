import { editVideoInfoSchema } from "@/components/forms/edit-video/schema";
import useZodForm from "./useZodForm";
import {
  MutationKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { editVideoInfo } from "@/actions/workspace";
import { toast } from "sonner";
import { VideoResponse, PreviewVideoPayload } from "@/types/index.type";

type EditVideoSuccessData = {
  id: string;
  title: string | null;
  description: string | null;
};

type UseEditVideoProps = {
  videoId: string;
  currentTitle: string;
  currentDescription: string;
  onSuccessCallback?: () => void;
};

export const useEditVideo = ({
  videoId,
  currentTitle,
  currentDescription,
  onSuccessCallback,
}: UseEditVideoProps) => {
  const queryClient = useQueryClient();

  const { register, watch, reset, onFormSubmit, errors } = useZodForm(
    editVideoInfoSchema,
    (formData) => mutate(formData),
    {
      title: currentTitle,
      description: currentDescription,
    }
  );

  const {
    mutate,
    isPending,
    error: mutationError,
  } = useMutation<
    { status: number; data: EditVideoSuccessData | null; error?: string },
    Error,
    { title: string; description: string }
  >({
    mutationKey: ["edit-video", videoId],
    mutationFn: (data) => editVideoInfo(videoId, data.title, data.description),
    onSuccess: (result) => {
      if (result?.status === 200 && result.data) {
        const updatedVideo = result.data;
        toast.success("Video successfully updated");

        queryClient.setQueryData<VideoResponse | undefined>(
          ["preview-video", videoId],
          (oldData) => {
            if (!oldData || !oldData.data) {
              return oldData;
            }
            const newData: PreviewVideoPayload = {
              ...oldData.data,
              title: updatedVideo.title,
              description: updatedVideo.description,
            };
            return {
              ...oldData,
              data: newData,
            };
          }
        );

        queryClient.invalidateQueries({ queryKey: ["preview-video", videoId] });

        reset({
          title: updatedVideo.title ?? "",
          description: updatedVideo.description ?? "",
        });

        if (onSuccessCallback) {
          onSuccessCallback();
        }
      } else {
        toast.error(result?.error || "Failed to update video.");
      }
    },
    onError: (error) => {
      toast.error("An error occurred: " + error.message);
      console.error("useEditVideo mutation error:", error);
    },
  });

  return { onFormSubmit, register, errors, isPending };
};
