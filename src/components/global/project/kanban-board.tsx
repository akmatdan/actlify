import React, { useState, useEffect } from "react";
import { Task, User } from "@prisma/client";
import KanbanColumn from "./kanban-column";
import { Loader2 } from "lucide-react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import KanbanCard from "./kanban-card"; // Import for DragOverlay
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"; // Import AlertDialog components
import { useQueryClient } from "@tanstack/react-query";
import { MoreHorizontal, Plus, Trash2 } from "lucide-react";

const KANBAN_COLUMNS = ["To do", "In progress", "In review", "Done"];

type Plan = "PRO" | "FREE";

// Re-exporting the type definition
export type TaskWithUser = Task & {
  User: User | null;
  assignees?: User[];
  fromSuggestion?: boolean;
  order?: number | null;
  workspaceId?: string | null;
};

export interface KanbanBoardProps {
  tasks: TaskWithUser[];
  projectId: string;
  workspaceId: string;
  currentUser: User;
  plan: Plan;
  onEditTaskClick: (task: TaskWithUser) => void;
  onDeleteTaskClick: (taskId: string) => void;
  onInitiateAddTask: (status: string) => void;
  onTaskUpdate: (
    taskId: string,
    newStatus: string,
    newOrder?: number
  ) => Promise<void>;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  projectId,
  workspaceId,
  currentUser,
  plan,
  onEditTaskClick,
  onDeleteTaskClick,
  onInitiateAddTask,
  onTaskUpdate,
}) => {
  const queryClient = useQueryClient();
  const [activeView, setActiveView] = useState("kanban");
  const [selectedTask, setSelectedTask] = useState<TaskWithUser | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [activeTask, setActiveTask] = useState<TaskWithUser | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [localTasks, setLocalTasks] = useState<TaskWithUser[]>(tasks); // Local state for optimistic updates

  // Sync localTasks with the tasks prop when it changes
  useEffect(() => {
    // If the parent component correctly provides a new array reference for 'tasks' upon update,
    // this effect will run and update localTasks.
    // The check 'tasks !== localTasks' might be redundant but can prevent an unnecessary
    // state update if the prop reference remains the same for some reason.
    if (tasks !== localTasks) {
      setLocalTasks(tasks);
    }
  }, [tasks]); // Directly depend on tasks

  // Group tasks by status using localTasks
  const columns = React.useMemo(() => {
    const grouped: { [key: string]: TaskWithUser[] } = {
      "To do": [],
      "In progress": [],
      "In review": [],
      Done: [],
    };

    localTasks.forEach((task) => {
      // Use localTasks here
      // Normalize the status to match our column IDs
      let status = task.status;
      if (!KANBAN_COLUMNS.includes(status)) {
        console.warn(`Task ${task.id} has unexpected status: ${status}`);
        status = "To do"; // Default to "To do" if status doesn't match
      }
      grouped[status].push({ ...task, status });
    });

    // Sort tasks within each column by order
    Object.keys(grouped).forEach((status) => {
      grouped[status].sort((a, b) => {
        const orderA = a.order ?? Infinity;
        const orderB = b.order ?? Infinity;
        if (orderA !== orderB) return orderA - orderB;
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      });
    });

    return KANBAN_COLUMNS.map((id) => ({
      id,
      title: id,
      tasks: grouped[id] || [],
    }));
  }, [localTasks]); // Depend on localTasks now

  const handleEditTask = (taskId: string) => {
    if (!localTasks) return; // Use localTasks
    if (onEditTaskClick) {
      const task = localTasks.find((t) => t.id === taskId); // Use localTasks
      if (task) {
        onEditTaskClick(task);
      }
    }
  };

  // Opens the delete confirmation dialog
  const handleDeleteRequest = (taskId: string) => {
    console.log(`[KanbanBoard] Delete requested for task: ${taskId}`);
    setTaskToDelete(taskId);
  };

  // Called when delete is confirmed in the dialog
  const confirmDeleteTask = () => {
    if (taskToDelete) {
      console.log(`[KanbanBoard] Confirming delete for task: ${taskToDelete}`);
      onDeleteTaskClick(taskToDelete); // Call the prop passed from parent
    }
    setTaskToDelete(null); // Close dialog
  };

  // --- Dnd-kit Setup ---
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }, // Slightly higher activation distance
    }),
    useSensor(KeyboardSensor)
  );

  function findTaskById(id: string): TaskWithUser | undefined {
    return localTasks?.find((task) => task.id === id); // Use localTasks
  }

  function findColumnIdForTask(taskId: string): string | undefined {
    for (const status of KANBAN_COLUMNS) {
      if (
        localTasks.some(
          // Use localTasks
          (task) =>
            task.id === taskId &&
            task.status?.toLowerCase() === status.toLowerCase()
        )
      ) {
        return status;
      }
    }
    return undefined;
  }

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = findTaskById(active.id as string);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveTask(null);
      return;
    }

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeTaskData = findTaskById(activeId); // Renamed to avoid conflict
    if (!activeTaskData) {
      setActiveTask(null);
      return;
    }

    const overTask = findTaskById(overId);
    const overColumnId = overId.replace("column-", "");
    const isOverColumn = overId.startsWith("column-");

    const newStatus = isOverColumn
      ? overColumnId
      : overTask?.status || activeTaskData.status; // Use activeTaskData

    if (!newStatus) {
      setActiveTask(null);
      return;
    }

    // Get tasks in the target column, excluding the active task
    const columnTasks = localTasks // Use localTasks
      .filter((task) => task.status === newStatus && task.id !== activeId)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    let newOrder: number;

    if (isOverColumn || columnTasks.length === 0) {
      // If dropping into an empty column or directly onto column
      newOrder = 1000;
    } else {
      const overTaskIndex = columnTasks.findIndex((t) => t.id === overId);

      if (overTaskIndex === -1) {
        // Task not found, append to end
        const lastTask = columnTasks[columnTasks.length - 1];
        newOrder = (lastTask?.order ?? 0) + 1000;
      } else {
        // Calculate order based on surrounding tasks
        const prevTask =
          overTaskIndex > 0 ? columnTasks[overTaskIndex - 1] : null;
        const nextTask = columnTasks[overTaskIndex];

        if (!prevTask) {
          // Dropping at the start
          newOrder = (nextTask?.order ?? 1000) / 2;
        } else if (!nextTask) {
          // Dropping at the end
          newOrder = (prevTask?.order ?? 0) + 1000;
        } else {
          // Dropping between tasks
          const prevOrder = prevTask?.order ?? 0;
          newOrder = (prevOrder + (nextTask?.order ?? prevOrder + 2000)) / 2;
        }
      }
    }

    // Ensure order is a valid number
    if (isNaN(newOrder)) {
      newOrder = (columnTasks.length + 1) * 1000;
    }

    // --- Optimistic Update ---
    // Create the updated task object
    const updatedTask = {
      ...activeTaskData,
      status: newStatus,
      order: Math.round(newOrder),
    };

    // Create the new task list
    const updatedTasks = localTasks.map((task) =>
      task.id === activeId ? updatedTask : task
    );

    // Update local state immediately
    setLocalTasks(updatedTasks);
    // --------------------------

    // Call the mutation function passed via props
    onTaskUpdate(activeId, newStatus, Math.round(newOrder)).catch((error) => {
      console.error("Failed to update task:", error);
      // Revert optimistic update on failure
      setLocalTasks(tasks); // Revert to original prop state
      // Optionally: Show an error message to the user
    });

    setActiveTask(null);
  };

  // Loading State
  if (isLoading || localTasks === null) {
    // Check localTasks
    return (
      <div className="flex items-center justify-center h-full min-h-[300px] text-neutral-500">
        <Loader2 className="h-6 w-6 animate-spin mr-2" />
        Loading board...
      </div>
    );
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-grow overflow-x-auto overflow-y-hidden pb-2">
          <div className="grid grid-flow-col auto-cols-max gap-4 h-full min-h-[300px]">
            {columns.map((column) => (
              <SortableContext
                key={column.id}
                items={column.tasks.map((task) => task.id)}
                strategy={verticalListSortingStrategy}
              >
                <KanbanColumn
                  id={column.id}
                  title={column.title}
                  tasks={column.tasks}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteRequest}
                  onInitiateAddTask={() => onInitiateAddTask(column.id)}
                  currentUser={currentUser}
                  plan={plan}
                />
              </SortableContext>
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeTask ? (
            <KanbanCard
              task={activeTask}
              onEdit={() => {}}
              onDelete={() => {}}
              currentUser={currentUser}
              plan={plan}
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!taskToDelete} // Dialog open state based on taskToDelete ID
        onOpenChange={(open) => {
          if (!open) {
            setTaskToDelete(null); // Close dialog if cancelled
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              task.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setTaskToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteTask}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default KanbanBoard;
