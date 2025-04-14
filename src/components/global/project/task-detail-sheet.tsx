import { useQueryClient, useMutation } from "@tanstack/react-query";
import { Task, User } from "@prisma/client";
import React, { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const KANBAN_COLUMNS = ["To do", "In progress", "In review", "Done"];

type Plan = "PRO" | "FREE";

interface TransformedTask extends Omit<Task, "assignees"> {
  description: string;
  estimation: string;
  type: string;
  assignees: Array<{
    id: string;
    name: string;
    initials: string;
    avatar?: string;
  }>;
}

export interface TaskDetailSheetProps {
  task: TransformedTask | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveTask: (task: Task) => void;
  availableAssignees: User[];
  plan: Plan;
  currentUser: User;
  projectId: string;
}

export const TaskDetailSheet: React.FC<TaskDetailSheetProps> = ({
  task,
  open,
  onOpenChange,
  onSaveTask,
  availableAssignees,
  plan,
  currentUser,
  projectId,
}) => {
  const queryClient = useQueryClient();

  const [localFormData, setLocalFormData] = useState<
    Partial<Task & TransformedTask>
  >({});

  // Update local form data when task changes
  useEffect(() => {
    if (task) {
      setLocalFormData({
        ...task,
        title: task.title ?? "",
        description: task.description ?? "",
        type: task.type ?? "",
        estimation: task.estimation ?? "",
      });
    } else {
      setLocalFormData({});
    }
  }, [task]);

  const handleInputChange = (
    field: keyof Task | keyof TransformedTask,
    value: any
  ) => {
    setLocalFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!localFormData) {
      console.log("[TaskDetailSheet] handleSave: formData is missing.");
      return;
    }
    console.log(
      "[TaskDetailSheet] handleSave called. formData:",
      localFormData
    );

    // For new tasks
    if (localFormData.id?.toString().startsWith("new-")) {
      console.log("[TaskDetailSheet] Handling NEW task creation.");
      if (!currentUser) {
        console.error(
          "[TaskDetailSheet] Cannot create task: currentUser is undefined."
        );
        return;
      }

      const newTaskData = {
        title: localFormData.title || "",
        description: localFormData.description || null,
        priority: localFormData.priority || "medium",
        status: localFormData.status || "To do",
        estimation: localFormData.estimation || null,
        type: localFormData.type || null,
        order: localFormData.order || 0,
        fromSuggestion: localFormData.fromSuggestion || false,
        confidence: localFormData.confidence || null,
        timestamp: localFormData.timestamp || null,
        videoId: localFormData.videoId || null,
        workspaceId: localFormData.workspaceId,
        projectId: projectId,
        userId: currentUser.id,
      };

      console.log(
        "[TaskDetailSheet] Calling onSaveTask with prepared data (cleaned):",
        newTaskData
      );
      onSaveTask(newTaskData as Task);
    } else {
      // For existing tasks
      const updatePayload = {
        title: localFormData.title,
        description: localFormData.description,
        priority: localFormData.priority,
        status: localFormData.status,
        estimation: localFormData.estimation,
        type: localFormData.type,
        order: localFormData.order,
      };

      console.log(
        "[TaskDetailSheet] Handling EXISTING task update with payload:",
        updatePayload
      );
      updateTask(updatePayload);
    }
  };

  const { mutate: updateTask } = useMutation({
    mutationFn: async (updatedTask: Partial<Task>) => {
      if (!task?.id) return null;
      console.log(
        "[TaskDetailSheet] Sending update request with data:",
        updatedTask
      );
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to update task");
      }
      const result = await response.json();
      console.log("[TaskDetailSheet] Update response:", result);
      return result;
    },
    onSuccess: (data) => {
      console.log("[TaskDetailSheet] Update successful:", data);
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      onOpenChange(false);
    },
    onError: (error) => {
      console.error("[TaskDetailSheet] Update failed:", error);
    },
  });

  if (!task) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="w-[400px] sm:w-[540px] overflow-y-auto"
        hideCloseButton
      >
        <SheetHeader>
          <SheetTitle>
            {task.id?.toString().startsWith("new-")
              ? "New Task"
              : "Task Details"}
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Title</Label>
            <Input
              value={localFormData.title ?? ""}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Task title"
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={localFormData.description ?? ""}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Task description"
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="status">Status</Label>
            <Select
              value={localFormData.status ?? "To do"}
              onValueChange={(value) => handleInputChange("status", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {KANBAN_COLUMNS.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Priority</Label>
            <Select
              value={localFormData.priority ?? "medium"}
              onValueChange={(value) => handleInputChange("priority", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Type</Label>
            <Input
              value={localFormData.type ?? ""}
              onChange={(e) => handleInputChange("type", e.target.value)}
              placeholder="Task type"
            />
          </div>

          <div className="space-y-2">
            <Label>Estimation</Label>
            <Input
              value={localFormData.estimation ?? ""}
              onChange={(e) => handleInputChange("estimation", e.target.value)}
              placeholder="e.g., 2 days"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {task.id?.toString().startsWith("new-")
                ? "Create Task"
                : "Save Changes"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
