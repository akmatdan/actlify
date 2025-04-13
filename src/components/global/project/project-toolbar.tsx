// src/components/project/project-toolbar.tsx
"use client"; // Needs to be client component for Tabs state

import React from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  LayoutGrid,
  Table,
  List,
  Calendar,
  Search,
  Filter,
  Plus,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock assignees - Add back here
const mockAssignees = [
  { id: "1", src: "", fallback: "AL" },
  { id: "2", src: "https://github.com/shadcn.png", fallback: "DT" },
  { id: "3", src: "/path/to/another-image.jpg", fallback: "JG" },
  { id: "4", src: "", fallback: "S" },
];

interface ProjectToolbarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const ProjectToolbar: React.FC<ProjectToolbarProps> = ({
  activeView,
  onViewChange,
}) => {
  return (
    <div className="flex justify-between items-center mb-4 flex-wrap gap-x-4 gap-y-2 pb-0">
      {/* View Tabs with Icons & Underline */}
      <Tabs value={activeView} onValueChange={onViewChange} className="order-1">
        {/* Remove background/border from TabsList, add bottom border for underline effect */}
        <TabsList className="bg-transparent p-0 h-auto gap-1 border-b border-neutral-800">
          {["kanban", "table", "list", "timeline"].map((view) => (
            <TabsTrigger
              key={view}
              value={view}
              disabled={view === "timeline"} // Disable timeline for now
              // Add bottom border for active state
              className={cn(
                "px-3 py-2 h-auto data-[state=active]:shadow-[inset_0_-2px_0_0_hsl(var(--primary))] data-[state=active]:text-primary text-neutral-400 hover:text-neutral-200 rounded-none text-sm font-medium gap-1.5 relative transition-none", // Use primary color for underline
                "focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-sm" // Ensure focus visible style is appropriate
              )}
              style={{ textTransform: "capitalize" }} // Capitalize view name
            >
              {view === "kanban" && <LayoutGrid className="w-4 h-4" />}
              {view === "table" && <Table className="w-4 h-4" />}
              {view === "list" && <List className="w-4 h-4" />}
              {view === "timeline" && <Calendar className="w-4 h-4" />}
              {view}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Right side controls */}
      <div className="flex items-center gap-2 order-2 ml-auto">
        {/* Search Input - Lighter background */}
        <div className="relative w-48">
          <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <Input
            type="search"
            placeholder="Search..."
            // Lighter background, softer border
            className="bg-neutral-800 border-neutral-700/80 rounded-md h-9 pl-9 text-sm focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-blue-500"
          />
        </div>

        {/* Filter Button - Lighter style */}
        <Button
          variant="outline"
          // Lighter background/border
          className="border-neutral-700/80 bg-neutral-800/50 hover:bg-neutral-700/60 text-neutral-300 hover:text-white h-9 text-sm relative px-3 gap-1.5 font-normal"
        >
          <Filter className="w-4 h-4" /> Filter
        </Button>

        {/* New Task Button - Dark solid background */}
        <Button className="bg-neutral-100 hover:bg-neutral-300 text-neutral-900 h-9 text-sm px-3 gap-1.5 font-medium">
          {" "}
          {/* Adjusted colors */}
          <Plus className="w-4 h-4" /> New Task
        </Button>
      </div>
    </div>
  );
};

export default ProjectToolbar;
