// src/components/global/project/project-view-manager.tsx
"use client";

import React, { useState, useEffect } from "react";
import { Task, User, Role, Plan } from "@prisma/client"; // Added Role and Plan import
import { Tabs, TabsContent } from "@/components/ui/tabs"; // Keep TabsContent
import ProjectToolbar from "./project-toolbar"; // Import toolbar
import KanbanBoard from "./kanban-board"; // Import Kanban board
import TaskDetailSheet from "../task-detail-sheet"; // Import from task-detail-sheet directory
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"; // Import React Query hooks
import ListView from "./list-view";
import { ReceivedTask } from "../task-detail-sheet"; // Import types from the same location
import { getProjectTasks } from "@/actions/workspace"; // Import the new action

type TaskWithUser = Task & {
  User: User | null;
  assignees?: User[];
  fromSuggestion?: boolean;
  order?: number | null;
  workspaceId?: string | null;
};

const KANBAN_COLUMNS = ["To do", "In progress", "In review", "Done"];

interface ProjectViewManagerProps {
  projectId: string; // Add projectId
  workspaceId: string; // Add workspaceId prop
  currentUser: User; // Make currentUser required
  plan: Plan; // Use the imported Plan enum type here
}

// Helper functions for variants (can be moved or duplicated if needed)
// These might need adjustment based on Task model fields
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
      return "default";
  }
};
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

// Helper function to generate initials
const getInitials = (
  firstName?: string | null,
  lastName?: string | null
): string => {
  const firstInitial = firstName?.[0]?.toUpperCase() || "";
  const lastInitial = lastName?.[0]?.toUpperCase() || "";
  return `${firstInitial}${lastInitial}` || "?"; // Return '?' if no initials
};

const ProjectViewManager: React.FC<ProjectViewManagerProps> = ({
  projectId,
  workspaceId,
  currentUser,
  plan,
}) => {
  const queryClient = useQueryClient();
  const [activeView, setActiveView] = useState("kanban");

  // Use React Query to fetch tasks using the action
  const {
    data: tasks = [],
    isLoading,
    error,
  } = useQuery<TaskWithUser[], Error>({
    // Specify Error type for error handling
    queryKey: ["tasks", projectId], // Keep the query key
    queryFn: () => getProjectTasks(projectId), // Use the backend action directly
    enabled: !!projectId,
  });

  // State for task detail sheet
  const [selectedTask, setSelectedTask] = useState<TaskWithUser | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // --- Placeholder for project members data ---
  const [availableAssignees, setAvailableAssignees] = useState<User[]>([]);
  useEffect(() => {
    // Temporary: Include current user and some example users
    const tempUsers: User[] = [];

    // Add current user if available
    if (currentUser) {
      tempUsers.push(currentUser);
    }

    // Add some example users (excluding current user)
    const exampleUsers: User[] = [
      {
        id: "user-1",
        email: "alice@example.com",
        firstname: "Alice",
        lastname: "Smith",
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        clerkid: "clerk1",
        trial: false,
        firstView: false,
        analyticsUsage: 0,
        aiAnalyticsUsage: 0,
        role: Role.USER,
        name: "Alice Smith",
        emailVerified: null,
        plan: Plan.FREE,
        subscriptionId: null,
        customerId: null,
        credits: 0,
        flowState: null,
        workspaceOwnerId: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        stripePriceId: null,
        stripeCurrentPeriodEnd: null,
        stripeSubscriptionStatus: null,
        aiCredits: 0,
      },
      {
        id: "user-2",
        email: "bob@example.com",
        firstname: "Bob",
        lastname: "Jones",
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        clerkid: "clerk2",
        trial: false,
        firstView: false,
        analyticsUsage: 0,
        aiAnalyticsUsage: 0,
        role: Role.USER,
        name: "Bob Jones",
        emailVerified: null,
        plan: Plan.FREE,
        subscriptionId: null,
        customerId: null,
        credits: 0,
        flowState: null,
        workspaceOwnerId: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        stripePriceId: null,
        stripeCurrentPeriodEnd: null,
        stripeSubscriptionStatus: null,
        aiCredits: 0,
      },
    ].filter((user) => !currentUser || user.id !== currentUser.id);

    setAvailableAssignees([...tempUsers, ...exampleUsers]);

    // TODO: Replace with actual API call
    // fetchAssignableUsers(projectId).then(setAvailableAssignees);
  }, [projectId, currentUser]); // Add currentUser to dependencies
  // ==========================================

  // == React Query Mutation for Task Creation ==
  const createTaskMutation = useMutation({
    mutationFn: async (
      // Use Omit to exclude fields managed by Prisma/database or added server-side
      newTaskData: Omit<Task, "id" | "createdAt" | "updatedAt" | "userId">
    ) => {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTaskData), // Send data prepared by TaskDetailSheet
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to create task");
      }
      return (await response.json()) as TaskWithUser; // Expect TaskWithUser back
    },
    onSuccess: (createdTask) => {
      console.log(
        "[ProjectViewManager] Task created successfully:",
        createdTask
      );
      // Invalidate the tasks query to refetch and update the UI
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    },
    onError: (error) => {
      // TODO: Implement proper error handling (e.g., toast notification)
      console.error("Error creating task:", error);
      alert(`Error: ${error.message}`); // Simple alert for now
    },
  });
  // ==========================================

  // == React Query Mutation for Task Update ==
  const updateTaskMutation = useMutation({
    mutationFn: async (data: { taskId: string } & Partial<Task>) => {
      try {
        // Ensure status is one of the valid values
        if (data.status && !KANBAN_COLUMNS.includes(data.status)) {
          throw new Error(`Invalid status: ${data.status}`);
        }

        // Use the correct, fully qualified API endpoint
        const apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${data.taskId}`;
        console.log(`[updateTaskMutation] Sending PATCH request to: ${apiUrl}`); // Log the URL

        const response = await fetch(apiUrl, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          // Try to get more error details from the response
          let errorDetails = "Failed to update task";
          try {
            const errorData = await response.json();
            errorDetails = errorData.message || errorData.error || errorDetails;
          } catch (e) {
            /* Ignore JSON parsing error */
          }
          throw new Error(`${errorDetails} (Status: ${response.status})`);
        }

        return await response.json();
      } catch (error) {
        console.error("[updateTaskMutation] Error:", error);
        throw error; // Re-throw to be caught by onError
      }
    },
    onMutate: async (newData) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["tasks", projectId] });

      // Snapshot the previous value
      const previousTasks = queryClient.getQueryData<TaskWithUser[]>([
        "tasks",
        projectId,
      ]);

      // Optimistically update to the new value
      queryClient.setQueryData<TaskWithUser[]>(["tasks", projectId], (old) => {
        if (!old) return [];
        return old.map((task) =>
          task.id === newData.taskId ? { ...task, ...newData } : task
        );
      });

      // Return a context object with the snapshotted value
      return { previousTasks };
    },
    onError: (err, newData, context) => {
      console.error("[updateTaskMutation] Error occurred:", err);
      // Rollback to the previous value if there's an error
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks", projectId], context.previousTasks);
      }
    },
    onSettled: () => {
      // Always refetch after error or success to ensure we're up to date
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    },
  });
  // ==========================================

  // == React Query Mutation for Task Deletion ==
  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId: string) => {
      // Construct the correct, fully qualified API endpoint URL
      const apiUrl = `/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`;
      console.log(`[deleteTaskMutation] Sending DELETE request to: ${apiUrl}`); // Log the correct URL

      const response = await fetch(apiUrl, {
        method: "DELETE",
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to delete task");
      }
      return { taskId };
    },
    onMutate: async (taskId) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["tasks", projectId] });

      // Snapshot the previous value
      const previousTasks = queryClient.getQueryData(["tasks", projectId]);

      // Optimistically update to the new value
      queryClient.setQueryData(
        ["tasks", projectId],
        (old: TaskWithUser[] | undefined) =>
          old ? old.filter((task) => task.id !== taskId) : []
      );

      // Return a context object with the snapshotted value
      return { previousTasks };
    },
    onSuccess: (data) => {
      console.log(
        "Task deleted successfully, invalidating query:",
        data?.taskId
      );
      // Invalidate query on success instead of manual state update
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    },
    onError: (error, taskId, context) => {
      console.error("Error deleting task:", taskId, error);
      // Rollback to the previous state if there was an error
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks", projectId], context.previousTasks);
      }
      // Optionally show error toast/notification
    },
  });
  // ==========================================

  // Handler for changing the view
  const handleViewChange = (view: string) => {
    setActiveView(view);
  };

  // Handler for clicking a task card
  const handleTaskClick = (task: TaskWithUser) => {
    // Handler expects TaskWithUser
    console.log("[ProjectViewManager] Task clicked:", task.id);
    setSelectedTask(task);
    setIsSheetOpen(true);
  };

  // Handler for sheet open state change
  const handleSheetOpenChange = (open: boolean) => {
    setIsSheetOpen(open);
    if (!open) {
      setSelectedTask(null); // Clear task when closing
    }
  };

  // Handler to initiate adding a new task
  const handleInitiateAddTask = (status: string) => {
    console.log(
      "[ProjectViewManager] Initiating add task with status:",
      status
    );
    // Set selectedTask to a default object for creation mode
    setSelectedTask({
      id: `new-${Date.now()}`,
      title: "",
      status:
        KANBAN_COLUMNS.find(
          (col) => col.toLowerCase() === status.toLowerCase()
        ) || "To do",
      createdAt: new Date(),
      updatedAt: new Date(),
      projectId: projectId,
      userId: "",
      description: null,
      dueDate: null,
      estimation: null,
      priority: "medium",
      type: null,
      fromSuggestion: false,
      confidence: null,
      timestamp: null,
      videoId: null,
      order: 0,
      workspaceId: workspaceId,
      User: null,
      assignees: [],
    } as TaskWithUser);
    setIsSheetOpen(true);
  };

  // Handler called by TaskDetailSheet specifically for *creating* new tasks
  const handleSaveTask = async (taskData: ReceivedTask) => {
    console.log(
      "[ProjectViewManager] handleSaveTask called with task data:",
      taskData
    );
    try {
      // Transform ReceivedTask to the format expected by the API
      const newTaskData = {
        title: taskData.title,
        description: taskData.description || null,
        priority: taskData.priority || "medium",
        status: taskData.status || "To do",
        estimation: taskData.estimation,
        type: taskData.type,
        projectId: projectId,
        userId: currentUser.id,
        fromSuggestion: taskData.fromSuggestion || false,
        confidence: null,
        timestamp: null,
        workspaceId: workspaceId,
        videoId: null,
        order: 0,
      };

      // Call the creation mutation
      await createTaskMutation.mutateAsync(newTaskData);
      console.log("[ProjectViewManager] Task creation mutation initiated.");
    } catch (err) {
      console.error(
        "[ProjectViewManager] handleSaveTask - Task creation failed pre-mutation:",
        err
      );
    }
  };

  // Transform the selected task for the detail sheet
  const transformedTaskForSheet = selectedTask
    ? {
        ...selectedTask,
        // Ensure required string fields are not null
        description: selectedTask.description ?? "",
        estimation: selectedTask.estimation ?? "",
        type: selectedTask.type ?? "",
        // Transform assignees array
        assignees: (selectedTask.assignees ?? []).map((user: User) => ({
          id: user.id,
          name: `${user.firstname ?? ""} ${user.lastname ?? ""}`.trim(),
          initials: getInitials(user.firstname, user.lastname),
          avatar: user.image ?? undefined, // Map image to avatar, ensuring undefined if null
        })),
      }
    : null;

  // Handler for task updates (drag and drop)
  const handleTaskUpdate = async (
    taskId: string,
    newStatus: string,
    newOrder?: number
  ): Promise<void> => {
    console.log(
      `[ProjectViewManager] handleTaskUpdate received. Task: ${taskId}, Status: ${newStatus}, Order: ${newOrder}`
    );

    if (!taskId || !newStatus) {
      console.error("[ProjectViewManager] Invalid task update parameters:", {
        taskId,
        newStatus,
      });
      return;
    }

    try {
      const existingTask = tasks.find((t) => t.id === taskId);
      if (!existingTask) {
        throw new Error("Task not found");
      }

      const updatePayload = {
        taskId,
        status: newStatus,
        order: typeof newOrder === "number" ? newOrder : existingTask.order,
        projectId: projectId,
      };

      await updateTaskMutation.mutateAsync(updatePayload);
      console.log("[ProjectViewManager] Task update completed successfully");
    } catch (error) {
      console.error("[ProjectViewManager] Task update failed:", error);
    }
  };

  // Handler called by KanbanBoard/ListView when delete is confirmed
  const handleDeleteTaskClick = (taskId: string): void => {
    console.log(
      `[ProjectViewManager] handleDeleteTaskClick called for: ${taskId}`
    );
    deleteTaskMutation.mutate(taskId);
  };

  // Display error state
  if (error) {
    return (
      <div className="text-red-500 p-4">
        Error loading tasks: {error.message}
      </div>
    );
  }

  return (
    <>
      <Tabs
        value={activeView}
        onValueChange={handleViewChange}
        className="flex flex-col flex-grow overflow-hidden"
      >
        {/* Toolbar controls the TabsList */}
        <ProjectToolbar
          activeView={activeView}
          onViewChange={handleViewChange}
          onAddTaskClick={() => handleInitiateAddTask("To do")}
        />

        {/* Tab Content Area */}
        <div className="flex-grow flex flex-col overflow-hidden mt-4">
          {/* Kanban View Content */}
          <TabsContent
            value="kanban"
            className="flex-grow overflow-hidden flex flex-col m-0 p-0"
          >
            <KanbanBoard
              tasks={tasks}
              projectId={projectId}
              workspaceId={workspaceId}
              currentUser={currentUser}
              plan={plan}
              onEditTaskClick={handleTaskClick}
              onDeleteTaskClick={handleDeleteTaskClick}
              onInitiateAddTask={handleInitiateAddTask}
              onTaskUpdate={handleTaskUpdate}
            />
          </TabsContent>

          {/* List View */}
          <TabsContent value="list" className="flex-grow overflow-auto m-0 p-4">
            <ListView
              tasks={tasks}
              onEditTaskClick={handleTaskClick}
              onDeleteTaskClick={handleDeleteTaskClick}
            />
          </TabsContent>
        </div>
      </Tabs>

      {/* Task Detail Sheet */}
      <TaskDetailSheet
        task={transformedTaskForSheet}
        open={isSheetOpen}
        onOpenChange={handleSheetOpenChange}
        onSaveTask={handleSaveTask}
        availableAssignees={availableAssignees}
        plan={plan}
        currentUser={currentUser}
        workspaceId={workspaceId}
        projectId={projectId}
        taskSource="project"
      />
    </>
  );
};

export default ProjectViewManager;
