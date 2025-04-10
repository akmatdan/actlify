"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { User, Play, Edit, Check, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

// Define the type for a single suggested task, mirroring the Prisma schema/selection
type SuggestedTask = {
  id: string;
  text: string;
  confidence: number;
  startTime: number;
  endTime: number;
  speaker: string | null;
  fromTranscript?: boolean;
  // priority?: string | null;
};

type Props = {
  assemblyAiTasks?: SuggestedTask[]; // Tasks from AssemblyAI
  aiTasks?: string[]; // Tasks from OpenAI
  videoId?: string; // Keep for potential future actions
};

const TaskSuggestions: React.FC<Props> = ({
  assemblyAiTasks = [],
  aiTasks = [],
  videoId,
}) => {
  const [selectedTasks, setSelectedTasks] = useState<Record<string, boolean>>(
    {}
  );
  const [isCreating, setIsCreating] = useState(false);
  const [editingTask, setEditingTask] = useState<SuggestedTask | null>(null);

  const selectedCount = Object.values(selectedTasks).filter(Boolean).length;
  const allSelected =
    selectedCount === assemblyAiTasks.length && assemblyAiTasks.length > 0;

  // Function to handle opening the edit dialog
  const handleEditTask = (task: SuggestedTask) => {
    setEditingTask({ ...task });
  };

  // Function to save the edited task
  const handleSaveEdit = () => {
    if (!editingTask) return;

    // Update the task in the assemblyAiTasks array
    // Note: In a real app, you would also need to save this to your backend
    const updatedTasks = assemblyAiTasks.map((task) =>
      task.id === editingTask.id ? editingTask : task
    );

    // Here you would normally save the updated task via API
    // For now, we'll just show a success toast
    toast.success("Task updated successfully");

    // Close the edit dialog
    setEditingTask(null);
  };

  const handleSelect = (taskId: string, checked: boolean | "indeterminate") => {
    setSelectedTasks((prev) => ({ ...prev, [taskId]: !!checked }));
  };

  const handleSelectAll = (checked: boolean | "indeterminate") => {
    if (checked === "indeterminate") return;

    if (checked) {
      // Select all tasks
      const allTasksSelected = assemblyAiTasks.reduce((acc, task) => {
        acc[task.id] = true;
        return acc;
      }, {} as Record<string, boolean>);
      setSelectedTasks(allTasksSelected);
    } else {
      // Deselect all tasks
      setSelectedTasks({});
    }
  };

  const handleCreateTasks = async () => {
    const selectedIds = Object.keys(selectedTasks).filter(
      (id) => selectedTasks[id]
    );

    if (selectedIds.length === 0) return;

    console.log(
      "Creating tasks from suggestions:",
      selectedIds,
      "for video:",
      videoId
    );

    setIsCreating(true);

    try {
      // Ensure videoId is available before making the API call
      if (!videoId) {
        throw new Error("Video ID is missing, cannot create tasks.");
      }

      // Get the current workspace ID from the URL
      const url = new URL(window.location.href);
      const pathSegments = url.pathname.split("/");
      const workspaceIdIndex = pathSegments.indexOf("dashboard") + 1;
      const workspaceId = pathSegments[workspaceIdIndex];

      if (!workspaceId) {
        throw new Error("Workspace ID is missing, cannot create tasks.");
      }

      // Make the API call
      const response = await fetch(
        `/api/videos/${videoId}/tasks/from-suggestions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            suggestedTaskIds: selectedIds,
            workspaceId,
          }),
        }
      );

      if (!response.ok) {
        // Attempt to parse error details from the response body
        let errorMessage = "Failed to create tasks";
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (parseError) {
          // Ignore if response body is not JSON or empty
        }
        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log("Tasks created successfully:", result);

      toast.success(
        `Successfully created ${
          result.createdCount || selectedIds.length
        } tasks!`
      );

      setSelectedTasks({}); // Clear selection on success

      // Redirect to the tasks page for this workspace
      window.location.href = `/dashboard/${workspaceId}/tasks`;
    } catch (error) {
      console.error("Error creating tasks:", error);
      toast.error(
        `Failed to create tasks: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    } finally {
      setIsCreating(false);
    }
  };

  const formatTimestamp = (ms: number) => {
    // If timestamp is 0, return "N/A" (not available)
    if (ms === 0) return "N/A";

    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  const jumpToTime = (ms: number) => {
    // If timestamp is 0, don't attempt to jump
    if (ms === 0) {
      toast.info("No specific timestamp available for this task");
      return;
    }

    const timeInSeconds = Math.floor(ms / 1000);
    const videoElement = document.querySelector("video");
    if (videoElement) {
      videoElement.currentTime = timeInSeconds;
      videoElement.play();
      toast.info(`Jumped to ${formatTimestamp(ms)}`);
    } else {
      toast.error("Video player not found");
    }
  };

  const hasAssemblyAiTasks = assemblyAiTasks.length > 0;
  const hasAiTasks = aiTasks.length > 0;

  return (
    <div className="space-y-6">
      {/* Edit Task Dialog */}
      <Dialog
        open={!!editingTask}
        onOpenChange={(open) => !open && setEditingTask(null)}
      >
        <DialogContent className="bg-background border-border max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Edit Task
            </DialogTitle>
          </DialogHeader>

          {editingTask && (
            <div className="space-y-6 py-4">
              {/* Task Title */}
              <div className="space-y-2">
                <Label htmlFor="task-text">Task Description</Label>
                <Textarea
                  id="task-text"
                  value={editingTask.text}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, text: e.target.value })
                  }
                  className="min-h-[100px]"
                />
              </div>

              {/* Confidence Level */}
              <div className="space-y-2">
                <Label>Confidence Level</Label>
                <RadioGroup
                  value={String(editingTask.confidence)}
                  onValueChange={(value) =>
                    setEditingTask({
                      ...editingTask,
                      confidence: parseFloat(value),
                    })
                  }
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="0.9" id="high" />
                    <Label htmlFor="high">High</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="0.7" id="medium" />
                    <Label htmlFor="medium">Medium</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="0.3" id="low" />
                    <Label htmlFor="low">Low</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Timestamp Info */}
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock size={14} className="mr-2" />
                <span>Timestamp: {formatTimestamp(editingTask.startTime)}</span>

                {editingTask.speaker && (
                  <div className="ml-4 flex items-center">
                    <User size={14} className="mr-2" />
                    <span>Speaker: {editingTask.speaker}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingTask(null)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Only show selection controls if there are AssemblyAI tasks */}
      {hasAssemblyAiTasks && (
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox
              id="select-all-tasks"
              disabled={assemblyAiTasks.length === 0}
              checked={allSelected}
              onCheckedChange={handleSelectAll}
            />
            <label htmlFor="select-all-tasks" className="cursor-pointer">
              {selectedCount} of {assemblyAiTasks.length} actionable tasks
              selected
            </label>
          </div>
          <Button
            onClick={handleCreateTasks}
            disabled={selectedCount === 0 || !videoId || isCreating}
            size="sm"
            className="gap-1"
          >
            {isCreating ? (
              <>
                <Clock size={16} className="animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Check size={16} />
                Create {selectedCount} Task{selectedCount !== 1 ? "s" : ""}
              </>
            )}
          </Button>
        </div>
      )}

      {!hasAssemblyAiTasks && !hasAiTasks && (
        <div className="text-center text-muted-foreground py-8 border rounded-lg border-dashed">
          <p>No task suggestions found for this video.</p>
          <p className="text-sm mt-1">
            Suggestions will appear here when available.
          </p>
        </div>
      )}

      {/* Render AssemblyAI Tasks (if any) */}
      {hasAssemblyAiTasks && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-muted-foreground">
            Detected Action Items
          </h3>
          <div className="grid gap-3">
            {assemblyAiTasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "border rounded-lg p-4 space-y-3 transition-colors",
                  selectedTasks[task.id]
                    ? "bg-muted/50 border-primary/40"
                    : "bg-card/80 hover:bg-card"
                )}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id={`task-${task.id}`}
                      checked={!!selectedTasks[task.id]}
                      onCheckedChange={(checked) =>
                        handleSelect(task.id, checked)
                      }
                      className="mt-1"
                    />
                    <div className="flex-1 space-y-1">
                      <label
                        htmlFor={`task-${task.id}`}
                        className="font-medium cursor-pointer"
                      >
                        {task.text}
                      </label>
                      <div className="flex items-center gap-x-3 text-xs text-muted-foreground">
                        <Badge
                          variant={
                            task.confidence > 0.8
                              ? "default"
                              : task.confidence > 0.5
                              ? "secondary"
                              : "outline"
                          }
                          className={cn(
                            "py-0.5",
                            task.confidence > 0.8
                              ? "bg-green-600/80 text-white border-green-700"
                              : task.confidence > 0.5
                              ? "bg-yellow-500/80 text-black border-yellow-600"
                              : "border-dashed"
                          )}
                        >
                          {task.confidence > 0.8
                            ? "High"
                            : task.confidence > 0.5
                            ? "Medium"
                            : "Low"}{" "}
                          Confidence
                        </Badge>
                        {task.startTime > 0 ? (
                          <span
                            className="flex items-center gap-1 cursor-pointer hover:text-primary"
                            onClick={() => jumpToTime(task.startTime)}
                          >
                            <Clock size={12} />{" "}
                            {formatTimestamp(task.startTime)}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-muted-foreground/70">
                            <Clock size={12} /> No timestamp
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground"
                    onClick={() => handleEditTask(task)}
                  >
                    <Edit size={14} className="mr-1" /> Edit
                  </Button>
                </div>

                <div className="flex items-center gap-x-4 text-sm text-muted-foreground ml-7">
                  {task.speaker && (
                    <span className="flex items-center gap-1">
                      <User size={14} /> Speaker {task.speaker}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Render OpenAI Tasks (if any) */}
      {hasAiTasks && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-muted-foreground">
            AI-Generated Tasks
          </h3>
          <div className="border rounded-lg p-4 bg-card/80">
            <ul className="list-disc list-inside space-y-3 pl-1">
              {aiTasks.map((taskText, index) => (
                <li key={`ai-${index}`} className="text-foreground/90">
                  {taskText}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskSuggestions;
