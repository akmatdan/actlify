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
      async (values: ProjectFormValues) =>
        createProject(workspaceId, values.name, values.description), // mutationFn
      {
        // Options object
        queryKey: ["workspace-projects", workspaceId], // Key to refetch projects list on success
        onSuccess: (data: Awaited<ReturnType<typeof createProject>>) => {
          // Explicit type for data
          if (data?.error) {
            // Throw error to be caught by onError
            throw new Error(data.error);
          } else {
            toast({
              title: "Success",
              description: "Project created successfully.",
            });
            form.reset();
            onSuccess?.(); // Close modal etc.
          }
        },
        onError: (error: any) => {
          toast({
            title: "Error",
            description: error.message || "Failed to create project.",
            variant: "destructive",
          });
        },
      }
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
