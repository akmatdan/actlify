import React from "react";
import { Task } from "@prisma/client";
import KanbanColumn from "./kanban-column"; // Import the column component

const KANBAN_COLUMNS = ["To do", "In progress", "Review / QA", "Done"]; // Define columns

interface KanbanBoardProps {
  tasks: Task[];
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks }) => {
  // Group tasks by status
  const tasksByStatus = KANBAN_COLUMNS.reduce((acc, status) => {
    // Ensure status from task matches column status case-insensitively
    acc[status] = tasks.filter(
      (task) => task.status?.toLowerCase() === status.toLowerCase()
    );
    return acc;
  }, {} as Record<string, Task[]>);

  return (
    <div className="flex-grow overflow-x-auto overflow-y-hidden pb-2">
      {/* Use grid for consistent spacing and auto-column flow */}
      <div className="grid grid-flow-col auto-cols-max gap-4 h-full min-h-[300px]">
        {KANBAN_COLUMNS.map((status) => (
          <KanbanColumn // Use KanbanColumn here
            key={status}
            title={status}
            tasks={tasksByStatus[status] || []} // Default to empty array if no tasks for status
          />
        ))}
        {/* Optional: Add column button */}
        {/* <Button variant="ghost" className="h-full text-neutral-500 hover:bg-neutral-800/50 border border-dashed border-neutral-700/60 w-[200px] self-start mt-[52px]">
          <PlusCircle size={16} className="mr-1"/> Add Column
        </Button> */}
      </div>
    </div>
  );
};

export default KanbanBoard;
