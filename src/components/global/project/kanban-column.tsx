// src/components/project/kanban-column.tsx
import React from "react";
import { Task } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import KanbanCard from "./kanban-card";

interface KanbanColumnProps {
  title: string;
  tasks: Task[];
  // Add props for drag-and-drop if implementing
  // Add prop for add task handler
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ title, tasks }) => {
  return (
    <div className="bg-neutral-900/60 rounded-lg p-3 flex flex-col h-full border border-neutral-800/80 w-[280px] flex-shrink-0">
      {/* Column Header */}
      <div className="flex justify-between items-center mb-4 px-1 flex-shrink-0">
        <h3 className="font-medium text-sm text-neutral-300">{title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-neutral-700/80 text-neutral-400 rounded-full px-2 py-0.5">
            {tasks.length}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-neutral-400 hover:text-white hover:bg-neutral-700/50"
            // Add onClick handler for adding task
          >
            <PlusCircle size={14} />
          </Button>
        </div>
      </div>

      {/* Tasks in Column - Make scrollable */}
      <div className="flex-grow overflow-y-auto space-y-3 pr-1 -mr-1">
        {tasks.map((task) => (
          <KanbanCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <div className="text-xs text-neutral-600 text-center py-4 border border-dashed border-neutral-700/60 rounded-md mt-2">
            No tasks
          </div>
        )}
      </div>
      {/* Add Card Button */}
      <Button
        variant="ghost"
        size="sm"
        className="mt-3 w-full justify-center text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700/40 h-8 flex-shrink-0"
        // Add onClick handler
      >
        <PlusCircle size={14} className="mr-1" /> Add card
      </Button>
    </div>
  );
};

export default KanbanColumn;
