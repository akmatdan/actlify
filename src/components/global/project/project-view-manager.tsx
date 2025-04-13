// src/components/global/project/project-view-manager.tsx
"use client";

import React, { useState } from "react";
import { Task } from "@prisma/client";
import { Tabs, TabsContent } from "@/components/ui/tabs"; // Keep TabsContent
import ProjectToolbar from "./project-toolbar"; // Import toolbar
import KanbanBoard from "./kanban-board"; // Import Kanban board

interface ProjectViewManagerProps {
  initialTasks: Task[]; // Receive tasks data
}

const ProjectViewManager: React.FC<ProjectViewManagerProps> = ({
  initialTasks,
}) => {
  const [activeView, setActiveView] = useState("kanban"); // State for the active tab
  const [tasks, setTasks] = useState<Task[]>(initialTasks); // State for tasks if mutation needed

  // Handler for changing the view
  const handleViewChange = (view: string) => {
    setActiveView(view);
  };

  // TODO: Implement task fetching/mutation logic if needed within this client component

  return (
    // Use Tabs to wrap Toolbar and Content for context, managing value with state
    <Tabs
      value={activeView}
      onValueChange={handleViewChange} // Use state setter
      className="flex flex-col flex-grow overflow-hidden"
    >
      {/* Toolbar controls the TabsList via onValueChange */}
      <ProjectToolbar
        activeView={activeView}
        onViewChange={handleViewChange} // Pass the handler
      />

      {/* Tab Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden mt-4">
        {/* Kanban View Content */}
        <TabsContent
          value="kanban"
          className="flex-grow overflow-hidden flex flex-col m-0 p-0"
        >
          <KanbanBoard tasks={tasks} />
        </TabsContent>

        {/* Placeholder for List View */}
        <TabsContent value="list" className="flex-grow m-0 p-4">
          <p className="text-muted-foreground">
            List view not implemented yet.
          </p>
        </TabsContent>

        {/* Placeholder for Table View */}
        <TabsContent value="table" className="flex-grow m-0 p-4">
          <p className="text-muted-foreground">
            Table view not implemented yet.
          </p>
        </TabsContent>

        {/* Timeline View */}
        <TabsContent value="timeline" className="flex-grow m-0 p-4">
          <p className="text-muted-foreground">
            Timeline view not implemented yet.
          </p>
        </TabsContent>

        {/* Render Task Suggestions in its own TabContent */}
        <TabsContent
          value="tasks"
          className="flex-grow overflow-hidden flex flex-col m-0 p-0"
        >
          {/* Ensure correct component name and pass necessary props */}
          {/* We assume `video` object containing `suggestedTasks` is available in the parent */}
          {/* If `ProjectViewManager` doesn't have `video`, this needs adjustment */}
          {/* <TaskSuggestions 
              assemblyAiTasks={video?.suggestedTasks || []} 
              videoId={videoId} 
           /> */}
          <p className="text-muted-foreground p-4">
            Task Suggestions View Placeholder
          </p>{" "}
          {/* Placeholder */}
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default ProjectViewManager;
