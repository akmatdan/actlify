import { z } from "zod";

export const ProjectFormSchema = z.object({
  name: z.string().min(3, "Project name must be at least 3 characters long"),
  description: z.string().optional(),
});

export type ProjectFormValues = z.infer<typeof ProjectFormSchema>;
