// src/components/project/project-toolbar.tsx
"use client"; // Needs to be client component for Tabs state

import React from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  LayoutGrid,
  Table,
  List,
  Calendar,
  Search,
  Filter,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProjectToolbarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  onAddTaskClick: () => void;
}

const ProjectToolbar: React.FC<ProjectToolbarProps> = ({
  activeView,
  onViewChange,
  onAddTaskClick,
}) => {
  return (
    <div className="flex items-center justify-between px-4 py-2">
      <TabsList className="grid w-[400px] grid-cols-2">
        <TabsTrigger value="kanban" className="flex items-center gap-2">
          <LayoutGrid className="h-4 w-4" />
          Kanban
        </TabsTrigger>
        <TabsTrigger value="list" className="flex items-center gap-2">
          <List className="h-4 w-4" />
          List
        </TabsTrigger>
      </TabsList>

      <div className="flex items-center gap-4">
        <Button onClick={onAddTaskClick} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>
    </div>
  );
};

export default ProjectToolbar;
