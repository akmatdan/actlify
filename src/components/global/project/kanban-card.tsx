// src/components/project/kanban-card.tsx
import React from "react";
import { User } from "@prisma/client"; // Import User for assignees
import { TaskWithUser } from "./kanban-board"; // Import TaskWithUser
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CheckSquare,
  MessageSquare,
  Paperclip,
  Clock,
  Edit,
  Trash2,
  GripVertical,
} from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";

// Define WorkspaceType (can be imported from a shared location)
// type WorkspaceType = "PERSONAL" | "PUBLIC" | "TEAM"; // No longer needed for assignee logic

// Define Plan type
type Plan = "PRO" | "FREE";

// Helper function to generate initials (copied from ProjectViewManager)
const getInitials = (
  firstName?: string | null,
  lastName?: string | null
): string => {
  const firstInitial = firstName?.[0]?.toUpperCase() || "";
  const lastInitial = lastName?.[0]?.toUpperCase() || "";
  return `${firstInitial}${lastInitial}` || "?";
};

// Helper function for type variant (copied from ProjectViewManager)
const getTypeVariant = (
  type: string | null | undefined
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

// Helper function for priority variant (copied from ProjectViewManager)
const getPriorityVariant = (
  priority: string | null | undefined
): "destructive" | "secondary" | "outline" | "default" => {
  switch (priority?.toLowerCase()) {
    case "high":
      return "destructive";
    case "medium":
      return "secondary";
    case "low":
      return "outline";
    default:
      return "default"; // Or handle null/undefined case explicitly
  }
};

// Remove mock data
// const mockAssignees = [...];

interface KanbanCardProps {
  task: TaskWithUser;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  currentUser: User;
  plan: Plan;
}

const KanbanCard: React.FC<KanbanCardProps> = ({
  task,
  onEdit,
  onDelete,
  currentUser,
  plan,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
      status: task.status,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragging ? "grabbing" : "grab",
    zIndex: isDragging ? 999 : "auto",
    position: "relative" as const,
  };

  const subtaskCount = 0;
  const commentCount = 0;
  const attachmentCount = 0;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-neutral-800 border border-neutral-700/50 rounded-lg p-3 text-sm shadow-sm hover:bg-neutral-700/80 hover:border-neutral-600/80 space-y-2 transition-colors duration-150 ${
        isDragging ? "ring-2 ring-blue-500 shadow-lg" : ""
      }`}
      {...attributes}
      {...listeners}
    >
      <div className="absolute top-1 right-1 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-neutral-400 hover:text-white hover:bg-neutral-700/50"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(task.id);
          }}
          title="Edit Task"
        >
          <Edit size={12} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-red-500/80 hover:text-red-500 hover:bg-red-900/30"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          title="Delete Task"
        >
          <Trash2 size={12} />
        </Button>
      </div>

      <div className="flex flex-wrap gap-1 items-center pr-10">
        {task.type && (
          <Badge
            variant={getTypeVariant(task.type)}
            className="text-xs font-normal px-1.5 py-0"
          >
            {task.type}
          </Badge>
        )}
        {task.priority && (
          <Badge
            variant={getPriorityVariant(task.priority)}
            className="text-xs font-normal px-1.5 py-0 capitalize"
          >
            {task.priority}
          </Badge>
        )}
      </div>
      <p className="font-medium text-neutral-100 leading-snug break-words pr-10">
        {task.title}
      </p>
      <div className="flex justify-between items-center pt-2 border-t border-neutral-700/50 min-h-[28px]">
        <div className="flex items-center -space-x-1">
          {plan === "FREE" ? (
            <Avatar
              key={currentUser.id}
              className="h-5 w-5 border-2 border-neutral-800"
              title={
                `${currentUser.firstname || ""} ${
                  currentUser.lastname || ""
                }`.trim() || currentUser.email
              }
            >
              <AvatarImage src={currentUser.image ?? undefined} />
              <AvatarFallback className="text-[10px] bg-neutral-600 text-white">
                {getInitials(currentUser.firstname, currentUser.lastname)}
              </AvatarFallback>
            </Avatar>
          ) : task.assignees && task.assignees.length > 0 ? (
            task.assignees.slice(0, 3).map((assignee) => (
              <Avatar
                key={assignee.id}
                className="h-5 w-5 border-2 border-neutral-800"
                title={
                  `${assignee.firstname || ""} ${
                    assignee.lastname || ""
                  }`.trim() || assignee.email
                }
              >
                <AvatarImage src={assignee.image ?? undefined} />
                <AvatarFallback className="text-[10px] bg-neutral-600 text-white">
                  {getInitials(assignee.firstname, assignee.lastname)}
                </AvatarFallback>
              </Avatar>
            ))
          ) : null}
        </div>
        <div className="flex items-center space-x-2 text-xs text-neutral-500">
          {task.estimation && (
            <span
              className="flex items-center"
              title={`Estimation: ${task.estimation}`}
            >
              <Clock className="w-3 h-3 mr-0.5" /> {task.estimation}
            </span>
          )}
          {subtaskCount > 0 && (
            <span className="flex items-center">
              <CheckSquare className="w-3 h-3 mr-0.5" /> {subtaskCount}
            </span>
          )}
          {commentCount > 0 && (
            <span className="flex items-center">
              <MessageSquare className="w-3 h-3 mr-0.5" /> {commentCount}
            </span>
          )}
          {attachmentCount > 0 && (
            <span className="flex items-center">
              <Paperclip className="w-3 h-3 mr-0.5" /> {attachmentCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default KanbanCard;
