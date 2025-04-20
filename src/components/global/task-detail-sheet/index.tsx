import React, { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  Tag,
  TriangleAlert,
  User,
  AlignLeft,
  ListChecks,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getPriorityVariant, getTypeVariant } from "../video-tasks"; // Assuming helpers are exported from here
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User as PrismaUser } from "@prisma/client"; // Ensure User is imported
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { TaskWithUser } from "@/types/task";
import {
  UseQueryResult,
  QueryObserverResult,
  RefetchOptions,
} from "@tanstack/react-query"; // Import necessary types

// Define Plan type
type Plan = "PRO" | "FREE";

// Helper function to generate initials (copied from KanbanCard)
const getInitials = (
  firstName?: string | null,
  lastName?: string | null
): string => {
  const firstInitial = firstName?.[0]?.toUpperCase() || "";
  const lastInitial = lastName?.[0]?.toUpperCase() || "";
  return `${firstInitial}${lastInitial}` || "?";
};

// Task interface (ensure this matches the data structure passed by parent)
// This is the structure the sheet *receives* initially
export interface ReceivedTask {
  id: string;
  title: string;
  description: string;
  estimation: string | null;
  type: string;
  assignees: Array<{
    id: string;
    name: string;
    initials: string;
    avatar?: string;
  }>;
  priority: string;
  // Add other fields from Prisma Task model if they exist and are needed for saving
  status?: string; // Add status if needed
  projectId?: string;
  dueDate?: Date | null;
  fromSuggestion?: boolean; // Add fromSuggestion
  userId?: string; // Add userId if needed for creator fallback
  createdAt?: Date; // Add createdAt
  updatedAt?: Date; // Add updatedAt
  // ... potentially others
}

// Define the type for the data passed to onSaveTask
// This should match the expected input of your API endpoint
// Adjust based on what parent's handleSaveTask expects
export type SaveTaskData = Omit<ReceivedTask, "id" | "assignees">;

// Define the type for the refetch function if passed down
type RefetchFn = (
  options?: RefetchOptions
) => Promise<QueryObserverResult<any[], Error>>;

interface TaskDetailSheetProps {
  task: ReceivedTask | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveTask?: (taskData: ReceivedTask) => void;
  availableAssignees?: PrismaUser[];
  currentUser?: PrismaUser; // Add current user prop
  plan: Plan; // Add plan prop
  workspaceId?: string; // Add workspaceId
  projectId?: string; // Add projectId
  taskSource: "project" | "aiSuggestion"; // <-- Add taskSource prop
  refetchAiTasks?: RefetchFn; // <-- Add optional refetch prop
}

export const TaskDetailSheet = ({
  task,
  open,
  onOpenChange,
  onSaveTask,
  availableAssignees = [],
  currentUser,
  plan,
  workspaceId,
  projectId,
  taskSource, // <-- Destructure taskSource
  refetchAiTasks, // <-- Destructure optional refetch function
}: TaskDetailSheetProps): JSX.Element | null => {
  const queryClient = useQueryClient();

  // --- Form State ---
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [type, setType] = useState("");
  const [estimation, setEstimation] = useState("");
  const [selectedAssigneeId, setSelectedAssigneeId] = useState<
    string | undefined
  >(undefined); // Use undefined for initial state
  const [status, setStatus] = useState(""); // Add state for status

  // Initialize state when task prop changes or sheet opens
  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      const currentPriority = (task.priority || "medium").toLowerCase();
      setPriority(
        ["low", "medium", "high"].includes(currentPriority)
          ? currentPriority
          : "medium"
      );
      setType(task.type || "");
      setEstimation(task.estimation || "");
      setStatus(task.status || "To do"); // Initialize status, default to 'To do'

      // Set selected assignee from task's assignees or default to current user for new tasks/FREE plan
      const firstAssigneeId = task.assignees?.[0]?.id;
      if (firstAssigneeId && plan === "PRO") {
        setSelectedAssigneeId(firstAssigneeId);
      } else if (
        (task.id.startsWith("new-") || plan === "FREE") && // Use plan here
        currentUser
      ) {
        // For new tasks or FREE plan, default to current user
        setSelectedAssigneeId(currentUser.id);
      } else {
        setSelectedAssigneeId(undefined);
      }
    } else {
      // Reset form for new task
      setTitle("");
      setDescription("");
      setPriority("medium");
      setStatus("To do"); // Default status for new tasks
      setType("");
      setEstimation("");
      setSelectedAssigneeId(undefined);
    }
  }, [task, currentUser, plan]); // Add plan to dependencies, remove workspaceType
  // -----------------

  const { mutate: updateTask, isPending: isSaving } = useMutation<
    TaskWithUser,
    Error,
    Partial<ReceivedTask>
  >({
    mutationFn: async (updatedTaskData) => {
      // --- Determine API endpoint based on taskSource ---
      if (!task?.id || task.id.startsWith("new-")) return null; // Don't update new tasks here

      let apiUrl = "";
      if (taskSource === "project") {
        if (!workspaceId || !projectId) {
          throw new Error(
            "Workspace ID and Project ID are required for updating project tasks"
          );
        }
        apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${task.id}`;
      } else if (taskSource === "aiSuggestion") {
        apiUrl = `/api/aitasks/${task.id}`;
      } else {
        throw new Error(`Invalid task source: ${taskSource}`);
      }
      // -------------------------------------------------

      console.log(
        `[TaskDetailSheet] Sending ${taskSource} update request to ${apiUrl} with data:`,
        updatedTaskData
      );

      const response = await fetch(apiUrl, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTaskData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Failed to update ${taskSource} task`
        );
      }

      const result = await response.json();
      console.log(`[TaskDetailSheet] ${taskSource} Update response:`, result);
      return result;
    },
    onSuccess: (data) => {
      console.log(`[TaskDetailSheet] ${taskSource} Update successful:`, data);

      // --- Use refetch or invalidate based on taskSource ---
      if (taskSource === "project") {
        // Still invalidate for project tasks
        queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      } else if (taskSource === "aiSuggestion") {
        if (refetchAiTasks) {
          console.log("[TaskDetailSheet] Calling refetchAiTasks directly.");
          refetchAiTasks({ cancelRefetch: false }) // Use refetch if available
            .then(() =>
              console.log("[TaskDetailSheet] refetchAiTasks completed.")
            )
            .catch((err) =>
              console.error("[TaskDetailSheet] refetchAiTasks failed:", err)
            );
        } else {
          // Fallback to invalidate if refetch function wasn't passed
          console.warn(
            "[TaskDetailSheet] refetchAiTasks not provided, falling back to invalidateQueries."
          );
          const videoId = (data as any)?.videoId;
          if (videoId && workspaceId && projectId) {
            queryClient.invalidateQueries({
              queryKey: ["aiTasks", videoId, workspaceId, projectId],
              refetchType: "all",
            });
          } else {
            queryClient.invalidateQueries({
              queryKey: ["aiTasks"],
              refetchType: "all",
            });
          }
        }
      }
      // -------------------------------------------------

      toast.success(`Task updated successfully`);
      onOpenChange(false);
    },
    onError: (error) => {
      console.error(`[TaskDetailSheet] ${taskSource} Update failed:`, error);
      toast.error(`Failed to update task: ${error.message}`);
    },
  });

  const handleSave = () => {
    console.log("[TaskDetailSheet] handleSave called with task:", task?.id);

    if (!task) {
      console.error("[TaskDetailSheet] Cannot save: task is null");
      return;
    }

    // For new tasks
    if (task.id.startsWith("new-")) {
      if (!onSaveTask) {
        console.error(
          "[TaskDetailSheet] Cannot create: onSaveTask not provided"
        );
        return;
      }

      const saveData: ReceivedTask = {
        ...task,
        title,
        description,
        priority,
        status,
        type,
        estimation,
        assignees: selectedAssigneeId
          ? availableAssignees
              .filter((u) => u.id === selectedAssigneeId)
              .map((user) => ({
                id: user.id,
                name:
                  `${user.firstname ?? ""} ${user.lastname ?? ""}`.trim() ||
                  user.email,
                initials: getInitials(user.firstname, user.lastname),
                avatar: user.image ?? undefined,
              }))
          : [],
      };

      console.log("[TaskDetailSheet] Creating new task:", saveData);
      onSaveTask(saveData);
      return;
    }

    // For existing tasks
    const updatePayload = {
      title,
      description,
      priority,
      status,
      type,
      estimation,
      assigneeId: selectedAssigneeId,
    };

    // Clean payload (remove undefined/null, except for assigneeId which needs null)
    Object.keys(updatePayload).forEach((key) => {
      const typedKey = key as keyof typeof updatePayload;
      // Keep null for assigneeId, remove undefined for others
      if (typedKey !== "assigneeId" && updatePayload[typedKey] === undefined) {
        delete updatePayload[typedKey];
      }
      // Optionally, remove nulls for non-assignee fields if API expects that
      // else if (typedKey !== 'assigneeId' && updatePayload[typedKey] === null) {
      //     delete updatePayload[typedKey];
      // }
    });

    console.log(
      `[TaskDetailSheet] Calling ${taskSource} update mutation with payload:`,
      updatePayload
    );
    updateTask(updatePayload as Partial<ReceivedTask>); // Cast might be needed
  };

  if (!task) return null;

  // Get the currently selected user's details for display
  const selectedUser = selectedAssigneeId
    ? availableAssignees.find((u) => u.id === selectedAssigneeId)
    : null;

  const isCreating = task.id.startsWith("new-");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[550px] sm:max-w-none flex flex-col p-0 border-l border-border [&>button.absolute.right-4.top-4]:hidden">
        <SheetHeader className="p-6 pb-4">
          {/* Editable Title */}
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title"
            className="text-xl font-semibold h-auto p-0 border-none focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none !bg-transparent"
          />
        </SheetHeader>

        <Separator className="bg-border" />

        <div className="flex-1 overflow-y-auto space-y-6 p-6 scrollbar-thin scrollbar-thumb-muted-foreground/30">
          {/* Meta Info / Tags Section - Inputs */}
          <div className="space-y-3">
            {/* Priority Select */}
            <div className="flex items-center text-sm">
              <TriangleAlert
                size={15}
                className="mr-2.5 text-muted-foreground"
              />
              <span className="w-20 text-muted-foreground font-medium">
                Priority
              </span>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="ml-auto h-7 capitalize w-auto min-w-[100px]">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* Status Display */}
            <div className="flex items-center text-sm">
              <ListChecks size={15} className="mr-2.5 text-muted-foreground" />
              <span className="w-20 text-muted-foreground font-medium">
                Status
              </span>
              {/* Status Display (Non-Editable Badge) */}
              <Badge
                variant="outline" // Use outline or another suitable variant
                className="capitalize ml-auto px-2 py-0.5"
              >
                {status || "Unknown"}
              </Badge>
            </div>
            {/* Type Select */}
            <div className="flex items-center text-sm">
              <Tag size={15} className="mr-2.5 text-muted-foreground" />
              <span className="w-20 text-muted-foreground font-medium">
                Type
              </span>
              {/* Type Display (Non-Editable) */}
              {type ? (
                <Badge
                  variant={getTypeVariant(type)} // Use existing helper for color
                  className="capitalize ml-auto"
                >
                  {type}
                </Badge>
              ) : (
                <span className="ml-auto text-muted-foreground text-xs">
                  Not set
                </span>
              )}
            </div>
            {/* Estimation Input */}
            <div className="flex items-center text-sm">
              <Clock size={15} className="mr-2.5 text-muted-foreground" />
              <span className="w-20 text-muted-foreground font-medium">
                Estimation
              </span>
              <Input
                value={estimation}
                onChange={(e) => setEstimation(e.target.value)}
                placeholder="e.g., 2h, 1d"
                className="ml-auto h-7 w-auto min-w-[100px] max-w-[120px] px-2"
              />
            </div>
            {/* Assignee Select - Conditionally Render based on plan */}
            {plan === "PRO" && (
              <div className="flex items-center text-sm">
                <User size={15} className="mr-2.5 text-muted-foreground" />
                <span className="w-20 text-muted-foreground font-medium">
                  Assignee
                </span>
                <Select
                  value={selectedAssigneeId}
                  onValueChange={setSelectedAssigneeId}
                  // Disable if personal workspace (though it's hidden, belt and suspenders)
                  // disabled={workspaceType === 'PERSONAL'}
                  // disabled={plan === 'FREE'} // Disable if FREE (though hidden)
                >
                  <SelectTrigger className="ml-auto h-7 w-auto min-w-[150px]">
                    <SelectValue placeholder="Select Assignee">
                      {selectedUser ? (
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage
                              src={selectedUser.image ?? undefined}
                            />
                            <AvatarFallback className="text-[10px]">
                              {getInitials(
                                selectedUser.firstname,
                                selectedUser.lastname
                              )}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs">
                            {(
                              `${selectedUser.firstname ?? ""} ${
                                selectedUser.lastname ?? ""
                              }`.trim() || selectedUser.email
                            ).substring(0, 20)}
                          </span>
                        </div>
                      ) : (
                        "Unassigned"
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Unassigned</SelectItem>
                    {availableAssignees.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={user.image ?? undefined} />
                            <AvatarFallback className="text-[10px]">
                              {getInitials(user.firstname, user.lastname)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs">
                            {(
                              `${user.firstname ?? ""} ${
                                user.lastname ?? ""
                              }`.trim() || user.email
                            ).substring(0, 20)}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <Separator className="bg-border/50" />

          {/* Editable Description */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground flex items-center">
              <AlignLeft size={16} className="mr-2" />
              Description
            </h4>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add task description..."
              className="min-h-[120px] text-sm"
            />
          </div>

          {/* Placeholder sections ... */}
          <Separator className="bg-border/50" />
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Subtasks
            </h4>
            <p className="text-sm text-muted-foreground text-center py-4">
              (Subtasks not implemented yet)
            </p>
          </div>
          <Separator className="bg-border/50" />
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Comments
            </h4>
            <p className="text-sm text-muted-foreground text-center py-4">
              (Comments not implemented yet)
            </p>
          </div>
        </div>

        <Separator className="bg-border mt-auto" />
        <SheetFooter className="p-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving
              ? "Saving..."
              : task?.id.startsWith("new-")
              ? "Create Task"
              : "Save Changes"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default TaskDetailSheet;
