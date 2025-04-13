import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal } from "lucide-react";

interface Task {
  id: string;
  title: string;
  description: string;
  estimation: string;
  type: "Dashboard" | "Mobile App";
  assignees: Array<{
    id: string;
    name: string;
    avatar?: string;
    initials: string;
  }>;
  priority: "Low" | "Medium" | "High";
}

interface VideoTasksProps {
  tasks: Task[];
  onTaskUpdate?: (taskId: string, updates: Partial<Task>) => void;
}

const VideoTasks: React.FC<VideoTasksProps> = ({ tasks, onTaskUpdate }) => {
  return (
    <div className="w-full">
      <div className="min-w-full">
        <div className="grid grid-cols-[auto,1fr,1fr,auto,auto,auto,auto] gap-4 items-center py-2 px-4 border-b border-[#2D2D2D]">
          <div className="w-6"></div>
          <div className="text-sm text-[#9D9D9D]">Task Name</div>
          <div className="text-sm text-[#9D9D9D]">Description</div>
          <div className="text-sm text-[#9D9D9D]">Estimation</div>
          <div className="text-sm text-[#9D9D9D]">Type</div>
          <div className="text-sm text-[#9D9D9D]">People</div>
          <div className="text-sm text-[#9D9D9D]">Priority</div>
        </div>

        {tasks.map((task) => (
          <div
            key={task.id}
            className="grid grid-cols-[auto,1fr,1fr,auto,auto,auto,auto] gap-4 items-center py-4 px-4 border-b border-[#2D2D2D] hover:bg-[#1D1D1D]"
          >
            <Checkbox />
            <div className="text-sm text-white">{task.title}</div>
            <div className="text-sm text-[#9D9D9D] truncate">
              {task.description}
            </div>
            <div className="text-sm text-[#9D9D9D]">{task.estimation}</div>
            <div
              className="px-2 py-1 rounded text-xs"
              style={{
                backgroundColor:
                  task.type === "Dashboard"
                    ? "rgba(147, 51, 234, 0.1)"
                    : "rgba(251, 146, 60, 0.1)",
                color: task.type === "Dashboard" ? "#9333EA" : "#FB923C",
              }}
            >
              {task.type}
            </div>
            <div className="flex -space-x-2">
              {task.assignees.map((assignee) => (
                <Avatar
                  key={assignee.id}
                  className="h-6 w-6 border-2 border-background"
                >
                  <AvatarImage src={assignee.avatar} />
                  <AvatarFallback>{assignee.initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div
                className="px-2 py-1 rounded text-xs"
                style={{
                  backgroundColor:
                    task.priority === "Low"
                      ? "rgba(96, 165, 250, 0.1)"
                      : task.priority === "Medium"
                      ? "rgba(234, 179, 8, 0.1)"
                      : "rgba(239, 68, 68, 0.1)",
                  color:
                    task.priority === "Low"
                      ? "#60A5FA"
                      : task.priority === "Medium"
                      ? "#EAB308"
                      : "#EF4444",
                }}
              >
                {task.priority}
              </div>
              <button className="text-[#9D9D9D] hover:text-white">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoTasks;
