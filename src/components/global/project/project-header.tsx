import React from "react";
import { Project, User } from "@prisma/client";
import { Prisma } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Users, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

// Define WorkspaceType
// type WorkspaceType = "PERSONAL" | "PUBLIC" | "TEAM"; // Or adjust based on your actual types

// Define Plan type
type Plan = "PRO" | "FREE";

// Use the specific type including WorkSpace name
type ProjectWithWorkspaceName = Prisma.ProjectGetPayload<{
  include: { WorkSpace: { select: { name: true } } };
}>;

// Mock/Placeholder data for assignees (can be passed as props later)
const mockAssignees = [
  { id: "1", src: "", fallback: "AL" },
  { id: "2", src: "https://github.com/shadcn.png", fallback: "DT" },
  { id: "3", src: "/path/to/another-image.jpg", fallback: "JG" },
  { id: "4", src: "", fallback: "S" },
];

interface ProjectHeaderProps {
  project: ProjectWithWorkspaceName;
  members: User[];
  plan: Plan; // Added plan prop
}

// Helper function to get initials
const getInitials = (name?: string | null): string => {
  if (!name) return "?";
  const names = name.split(" ");
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  }
  return names[0].substring(0, 2).toUpperCase();
};

const ProjectHeader: React.FC<ProjectHeaderProps> = ({
  project,
  members,
  plan, // Added plan prop
}) => {
  const projectInitial = project.name
    ? project.name.charAt(0).toUpperCase()
    : "P";

  return (
    <div className="flex items-center justify-between">
      {/* Left Side: Icon and Title */}
      <div className="flex items-center gap-3 flex-shrink min-w-0">
        {/* Project Icon */}
        <div className="flex-shrink-0 w-9 h-9 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-lg font-bold text-white">{projectInitial}</span>
        </div>

        {/* Project Title */}
        <h1 className="text-4xl font-bold">{project.name}</h1>
      </div>

      {/* Right Side: Avatars and Invite Button */}
      {plan === "PRO" && (
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Avatar Pile - Use members data */}
          {members.length > 0 && (
            <div className="flex items-center -space-x-2">
              {members.slice(0, 3).map((member) => (
                <Avatar
                  key={member.id}
                  className="h-8 w-8 border-2 border-background"
                >
                  <AvatarImage
                    src={member.image || undefined}
                    alt={member.firstname || "User"}
                  />
                  <AvatarFallback className="text-xs bg-neutral-700 text-neutral-200 font-medium">
                    {getInitials(member.firstname)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {/* Optional: Display +N if more members */}
              {members.length > 3 && (
                <Avatar className="h-8 w-8 border-2 border-background">
                  <AvatarFallback className="text-xs bg-neutral-600 text-neutral-200 font-medium">
                    +{members.length - 3}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          )}

          <Button
            size="sm"
            variant="outline"
            className="border-neutral-700/80 bg-neutral-800/50 hover:bg-neutral-700/60 text-neutral-300 hover:text-white h-9 text-sm gap-1.5 px-3 font-normal"
          >
            <Users className="w-4 h-4" /> Invite
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProjectHeader;
