import { Task, User } from "@prisma/client";

export type TaskWithUser = Task & {
  User: User | null;
  assignees?: User[];
  fromSuggestion?: boolean;
  order?: number | null;
  workspaceId?: string | null;
};
