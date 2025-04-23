import React, { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  MoreHorizontal,
  Hash,
  AlignLeft,
  Calendar,
  Tag,
  Users,
  TriangleAlert,
  Plus,
  Merge,
  Clock,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import axios from "axios";

// Helper function to format milliseconds to MM:SS
const formatTimestamp = (ms: number | undefined | null): string | null => {
  if (ms === null || ms === undefined || isNaN(ms) || ms < 0) {
    return null;
  }
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
};

interface Task {
  id: string;
  title: string;
  description: string;
  estimation: string | null;
  type: "Dashboard" | "Mobile App" | string;
  assignees: Array<{
    id: string;
    name: string;
    avatar?: string;
    initials: string;
  }>;
  priority: "Low" | "Medium" | "High" | string;
  status?: string;
  order?: number;
  startTime?: number | null; // Use number | null to match backend potential null values
  endTime?: number | null;
}

interface VideoTasksProps {
  tasks: Task[];
  onMergeTasks?: (selectedAiTaskIds: string[]) => void;
  onTaskCardClick?: (task: Task) => void;
}

export const getPriorityVariant = (
  priority: Task["priority"]
): "destructive" | "secondary" | "outline" | "default" => {
  switch (priority?.toLowerCase()) {
    case "high":
      return "destructive";
    case "medium":
      return "secondary";
    case "low":
      return "outline";
    default:
      return "default";
  }
};

export const getTypeVariant = (
  type: Task["type"]
): "secondary" | "default" | "outline" => {
  switch (type?.toLowerCase()) {
    case "dashboard":
    case "planning":
      return "secondary";
    case "mobile app":
    case "development":
    case "bug fix":
      return "default";
    default:
      return "outline";
  }
};

const TaskCard = ({
  task,
  isSelected,
  isMerged,
  onCheckboxChange,
  onTaskClick,
}: {
  task: Task;
  isSelected: boolean;
  isMerged: boolean;
  onCheckboxChange: (taskId: string, checked: boolean | string) => void;
  onTaskClick: (task: Task) => void;
}) => {
  return (
    <Card
      className={cn(
        "overflow-hidden transition-colors border bg-card/50",
        isSelected && !isMerged && "border-primary/60 bg-muted/40",
        !isSelected &&
          !isMerged &&
          "border-border hover:bg-muted/40 cursor-pointer",
        isMerged && "border-border/40 bg-card/30 opacity-50 cursor-not-allowed"
      )}
      onClick={() => {
        if (!isMerged) {
          onTaskClick(task);
        }
      }}
    >
      <CardContent className="p-4 flex items-start gap-4">
        <div className="flex items-center gap-2">
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center h-full pt-1"
          >
            <Checkbox
              id={`task-${task.id}`}
              checked={isSelected}
              disabled={isMerged}
              onCheckedChange={(checked) => onCheckboxChange(task.id, checked)}
              aria-label={`Select task ${task.title}`}
              className={cn("flex-shrink-0", isMerged && "cursor-not-allowed")}
            />
          </div>
        </div>
        <div className="flex-grow space-y-1.5">
          <div className="flex items-center justify-between">
            <p className="font-medium text-sm leading-tight text-foreground">
              {task.title || "Untitled Task"}
            </p>
            {isMerged && (
              <Badge
                variant="secondary"
                className="text-xs px-1.5 py-0.5 bg-green-700/20 border-green-700/40 text-green-400"
              >
                Merged
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {task.description || "No description"}
          </p>
          <div className="flex items-center flex-wrap gap-x-2 gap-y-1 pt-2">
            <Badge
              variant={getPriorityVariant(task.priority)}
              className="capitalize text-xs px-1.5 py-0.5"
            >
              <TriangleAlert size={10} className="mr-1" />
              {task.priority || "-"}
            </Badge>
            <Badge
              variant={getTypeVariant(task.type)}
              className="capitalize text-xs px-1.5 py-0.5"
            >
              <Tag size={10} className="mr-1" />
              {task.type || "-"}
            </Badge>
            {task.estimation ? (
              <Badge variant="outline" className="text-xs px-1.5 py-0.5">
                <Clock size={10} className="mr-1" />
                {task.estimation}
              </Badge>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const VideoTasks: React.FC<VideoTasksProps> = ({
  tasks,
  onMergeTasks,
  onTaskCardClick,
}) => {
  const [selectedTaskIds, setSelectedTaskIds] = useState<Set<string>>(
    new Set()
  );

  const handleCheckboxChange = (taskId: string, checked: boolean | string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task?.status === "Merged") return;

    setSelectedTaskIds((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(taskId);
      } else {
        next.delete(taskId);
      }
      return next;
    });
  };

  const handleMergeClick = () => {
    if (onMergeTasks) {
      const idsToMerge = Array.from(selectedTaskIds).filter((id) => {
        const task = tasks.find((t) => t.id === id);
        return task?.status !== "Merged";
      });
      if (idsToMerge.length > 0) {
        onMergeTasks(idsToMerge);
      } else {
        toast.info("Selected tasks have already been merged.");
      }
    }
  };

  const canMerge = Array.from(selectedTaskIds).some((id) => {
    const task = tasks.find((t) => t.id === id);
    return task?.status !== "Merged";
  });

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex justify-end px-1 mb-1">
        <Button
          size="sm"
          variant="outline"
          onClick={handleMergeClick}
          disabled={!canMerge}
        >
          <Merge className="mr-2 h-4 w-4" />
          Merge Selected (
          {
            Array.from(selectedTaskIds).filter(
              (id) => tasks.find((t) => t.id === id)?.status !== "Merged"
            ).length
          }
          )
        </Button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isSelected={selectedTaskIds.has(task.id)}
            isMerged={task.status === "Merged"}
            onCheckboxChange={handleCheckboxChange}
            onTaskClick={(t) => onTaskCardClick?.(t)}
          />
        ))}
      </div>
    </div>
  );
};

export default VideoTasks;
