// src/components/project/kanban-card.tsx
import React from "react";
import { Task } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckSquare, MessageSquare, Paperclip } from "lucide-react";

// Mock/Placeholder data for assignees (can be passed as props later)
const mockAssignees = [
  { id: "1", src: "https://github.com/shadcn.png", fallback: "U1" },
  { id: "2", src: "", fallback: "U2" },
];

interface KanbanCardProps {
  task: Task;
  // Add onClick handler prop
}

const KanbanCard: React.FC<KanbanCardProps> = ({ task }) => {
  // Placeholder logic for tags, subtasks, comments, attachments
  const tags = ["UI Design", "Bug"]; // Example tags
  const subtaskProgress = "1/2";
  const commentCount = 2;
  const attachmentCount = 1;

  return (
    <div
      key={task.id}
      className="bg-neutral-800 border border-neutral-700/50 rounded-lg p-3 text-sm cursor-pointer shadow-sm hover:bg-neutral-700/80 hover:border-neutral-600/80 space-y-2 transition-colors duration-150"
      // Add onClick handler here
    >
      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="text-xs bg-pink-800/50 text-pink-200 border-pink-700/60 font-normal px-1.5 py-0"
          >
            {tag}
          </Badge>
        ))}
      </div>
      {/* Title */}
      <p className="font-medium text-neutral-100 leading-snug">{task.title}</p>
      {/* Footer: Assignees & Counts */}
      <div className="flex justify-between items-center pt-2 border-t border-neutral-700/50">
        {/* Assignees */}
        <div className="flex items-center -space-x-1">
          {mockAssignees.slice(0, 2).map((a) => (
            <Avatar key={a.id} className="h-5 w-5 border-2 border-neutral-800">
              <AvatarImage src={a.src} />
              <AvatarFallback className="text-[10px] bg-neutral-600 text-white">
                {a.fallback}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
        {/* Counts */}
        <div className="flex items-center space-x-2 text-xs text-neutral-500">
          {subtaskProgress && (
            <span className="flex items-center">
              <CheckSquare className="w-3 h-3 mr-0.5" /> {subtaskProgress}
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
