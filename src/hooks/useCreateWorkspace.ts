import { createWorkspace } from "@/actions/workspace";
import { useMutationData } from "./useMutationData";
import useZodForm from "./useZodForm";
import { workspaceSchema } from "@/components/forms/workspace-form/schema";
import { useRouter } from "next/navigation";

export const useCreateWorkspace = () => {
  const router = useRouter();

  const { mutate, isPending } = useMutationData(
    ["create-workspace"],
    async (data: { name: string }) => {
      const response = await createWorkspace(data.name);
      if (response.status === 201) {
        router.refresh();
      }
      return response;
    },
    "user-workspaces"
  );

  const { errors, onFormSubmit, register } = useZodForm(
    workspaceSchema,
    mutate
  );

  return { errors, onFormSubmit, register, isPending };
};
