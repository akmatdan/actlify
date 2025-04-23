import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProjectFormSchema, ProjectFormValues } from "./schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutationData } from "@/hooks/useMutationData";
import { createProject } from "@/actions/project"; // Import the action
// import { createProject } from '@/actions/project'; // TODO: Create this action

// Props will likely include workspaceId and maybe onSuccess callback
interface ProjectFormProps {
  workspaceId: string;
  onSuccess?: () => void; // Optional: To close modal or refetch data
}

const ProjectForm: React.FC<ProjectFormProps> = ({
  workspaceId,
  onSuccess,
}) => {
  const { toast } = useToast();

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(ProjectFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  // Correct usage: mutationFn first, then options object
  const { mutate: createProjectMutate, isPending: isCreatingProject } =
    useMutationData(
      ["create-project", workspaceId], // 1. mutationKey
      async (
        values: ProjectFormValues // 2. mutationFn
      ) => createProject(workspaceId, values.name, values.description),
      "workspace-projects", // 3. queryKey (string) to invalidate
      () => {
        // 4. onSuccess callback
        toast({
          title: "Success",
          description: "Project created successfully.",
        });
        form.reset();
        onSuccess?.();
      }
      // Note: The custom hook handles basic success/error toasts and invalidation.
      // We don't pass the full options object here.
    );

  const onSubmit = (values: ProjectFormValues) => {
    console.log("Form submitted:", values, "for workspace:", workspaceId);
    createProjectMutate(values);
  };

  const isLoading = isCreatingProject; // Use mutation loading state

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter project name..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Add a brief description..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? "Creating..." : "Create Project"}
        </Button>
      </form>
    </Form>
  );
};

export default ProjectForm;
