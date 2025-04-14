// src/components/project/kanban-column.tsx
import React from "react";
import { Task, User } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import KanbanCard from "./kanban-card";
import { TaskWithUser } from "./kanban-board";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";

const KANBAN_COLUMNS = ["To do", "In progress", "In review", "Done"];

// Define Plan type
type Plan = "PRO" | "FREE";

interface KanbanColumnProps {
  id: string;
  title: string;
  tasks: TaskWithUser[];
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onInitiateAddTask?: () => void;
  currentUser: User;
  plan: Plan;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  id,
  title,
  tasks,
  onEditTask,
  onDeleteTask,
  onInitiateAddTask,
  currentUser,
  plan,
}) => {
  // Normalize the column ID to match KANBAN_COLUMNS
  const normalizedId =
    KANBAN_COLUMNS.find(
      (status) => status.toLowerCase() === id.toLowerCase()
    ) || id;

  const { setNodeRef, isOver } = useDroppable({
    id: `column-${normalizedId}`,
    data: {
      type: "Column",
      id: normalizedId,
      title,
    },
  });

  const taskIds = React.useMemo(() => tasks.map((task) => task.id), [tasks]);

  return (
    <div
      ref={setNodeRef}
      className={`bg-neutral-900/60 rounded-lg p-3 flex flex-col h-full border ${
        isOver
          ? "border-blue-500/50 bg-neutral-800/70 ring-1 ring-blue-500/20"
          : "border-neutral-800/80"
      } w-[280px] flex-shrink-0 transition-all duration-150`}
    >
      {/* Column Header */}
      <div className="flex justify-between items-center mb-4 px-1 flex-shrink-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-sm text-neutral-300">{title}</h3>
          <span className="text-xs bg-neutral-700/80 text-neutral-400 rounded-full px-2 py-0.5">
            {tasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-neutral-400 hover:text-white hover:bg-neutral-700/50"
          onClick={onInitiateAddTask}
        >
          <PlusCircle size={14} />
        </Button>
      </div>

      {/* Tasks List */}
      <div className="flex-grow overflow-y-auto space-y-3 pr-1 -mr-1 scrollbar-thin scrollbar-thumb-muted-foreground/20">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          <div className="space-y-2 min-h-[100px]">
            {tasks.map((task) => (
              <KanbanCard
                key={task.id}
                task={task}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
                currentUser={currentUser}
                plan={plan}
              />
            ))}
            {tasks.length === 0 && !isOver && (
              <div className="text-xs text-neutral-600 text-center py-4 border border-dashed border-neutral-700/60 rounded-md">
                Drop tasks here
              </div>
            )}
          </div>
        </SortableContext>
      </div>

      {/* Add Card Button */}
      <Button
        variant="ghost"
        size="sm"
        className="mt-3 w-full justify-center text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700/40 h-8 flex-shrink-0"
        onClick={onInitiateAddTask}
      >
        <PlusCircle size={14} className="mr-1" /> Add card
      </Button>
    </div>
  );
};

export default KanbanColumn;
