import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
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
  GripVertical,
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
  estimation: string;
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
  onOrderChange?: (tasks: Task[]) => void;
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

const SortableTaskCard = ({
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
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        "overflow-hidden transition-colors border bg-card/50",
        isSelected && !isMerged && "border-primary/60 bg-muted/40",
        !isSelected &&
          !isMerged &&
          "border-border hover:bg-muted/40 cursor-pointer",
        isMerged && "border-border/40 bg-card/30 opacity-60 cursor-not-allowed"
      )}
      onClick={() => {
        if (!isMerged) {
          onTaskClick(task);
        }
      }}
    >
      <CardContent className="p-4 flex items-start gap-4">
        <div className="flex items-center gap-2">
          <div {...attributes} {...listeners} className="cursor-grab">
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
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
              className="flex-shrink-0"
            />
          </div>
        </div>
        <div className="flex-grow space-y-1.5">
          <p className="font-medium text-sm leading-tight text-foreground">
            {task.title || "Untitled Task"}
          </p>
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
            {task.estimation && (
              <Badge variant="outline" className="text-xs px-1.5 py-0.5">
                <Clock size={10} className="mr-1" />
                {task.estimation}
              </Badge>
            )}
            {formatTimestamp(task.startTime) && (
              <Badge
                variant="outline"
                className="text-xs px-1.5 py-0.5 font-mono"
              >
                <Clock size={10} className="mr-1" />
                {formatTimestamp(task.startTime)}
              </Badge>
            )}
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
  onOrderChange,
}) => {
  const [selectedTaskIds, setSelectedTaskIds] = useState<Set<string>>(
    new Set()
  );
  const [orderedTasks, setOrderedTasks] = useState(tasks);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setOrderedTasks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const newItems = arrayMove(items, oldIndex, newIndex);

        // Update orders in the backend
        const updates = newItems.map((task, index) => ({
          taskId: task.id,
          order: index,
        }));

        axios.patch(`/api/tasks/${active.id}`, { updates }).catch((error) => {
          console.error("Failed to update task order:", error);
          toast.error("Failed to update task order");
        });

        if (onOrderChange) {
          onOrderChange(newItems);
        }

        return newItems;
      });
    }
  };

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

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={orderedTasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {orderedTasks.map((task) => (
              <SortableTaskCard
                key={task.id}
                task={task}
                isSelected={selectedTaskIds.has(task.id)}
                isMerged={task.status === "Merged"}
                onCheckboxChange={handleCheckboxChange}
                onTaskClick={(t) => onTaskCardClick?.(t)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default VideoTasks;
