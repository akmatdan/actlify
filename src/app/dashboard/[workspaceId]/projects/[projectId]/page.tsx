import React from "react";
import { getProjectById, getVideosByProjectId } from "@/actions/project"; // Import actions
import { getTasksByProjectId } from "@/actions/task";
import { Task, Video, Project, User, Subscription } from "@prisma/client";
import { Prisma } from "@prisma/client"; // Import Prisma namespace for combined types
import ProjectHeader from "@/components/global/project/project-header"; // Import new component
import ProjectViewManager from "@/components/global/project/project-view-manager"; // Import new client component
import { ChevronLeft, ChevronRight } from "lucide-react";
// Removed Clerk imports as they were causing issues
// import { getAuth } from "@clerk/nextjs/server";
import { client as prisma } from "@/lib/prisma"; // Import prisma client

// Define User with Subscription
type UserWithSubscription = Prisma.UserGetPayload<{
  include: { subscription: true };
}>;

// Define type including workspace name AND workspace owner (User with Subscription)
type ProjectWithDetails = Prisma.ProjectGetPayload<{
  include: {
    WorkSpace: {
      select: {
        name: true;
        User: { include: { subscription: true } }; // Include user with subscription
      };
    };
  };
}>;

const ProjectDetailPage = async ({
  params,
}: {
  // Simpler type without React.FC
  params: { workspaceId: string; projectId: string };
}) => {
  const { workspaceId, projectId } = params;
  // Removed auth call
  // const session = getAuth();
  // const clerkId = session.userId;

  // --- Data Fetching ---
  // Fetch Project, including Workspace owner and their subscription
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      WorkSpace: {
        select: {
          name: true,
          User: { include: { subscription: true } }, // Include user with subscription
        },
      },
    },
  });

  // Fetch Tasks (including assigned user)
  const tasks = await prisma.task.findMany({
    where: { projectId },
    include: { User: true }, // Include the assigned user
  });

  // Fetch Videos
  const videos = await prisma.video.findMany({
    where: { projectId },
  });

  // Fetch workspace members
  const workspaceMembersRaw = await prisma.member.findMany({
    where: { workSpaceId: workspaceId },
    include: { User: true }, // Include the full User object for each member
  });

  // Extract unique users assigned to tasks
  const assignedUsers = tasks.reduce((acc: User[], task) => {
    if (task.User && !acc.some((u) => u.id === task.userId)) {
      acc.push(task.User);
    }
    return acc;
  }, []);

  // Extract valid User objects from workspace members
  const workspaceMemberUsers = workspaceMembersRaw
    .map((member) => member.User)
    .filter((user): user is User => user !== null); // Type guard to filter out null users

  // Combine creator, assigned users, and workspace members, ensuring uniqueness
  const combinedMembersMap = new Map<string, User>();
  // Add creator first (if exists)
  if (project?.WorkSpace.User) {
    combinedMembersMap.set(project.WorkSpace.User.id, project.WorkSpace.User);
  }
  // Add others (overwriting creator if they are also assignees/members, which is fine)
  assignedUsers.forEach((user) => combinedMembersMap.set(user.id, user));
  workspaceMemberUsers.forEach((user) => combinedMembersMap.set(user.id, user)); // Overwrites duplicates, keeping the latest instance
  const combinedMembers = Array.from(combinedMembersMap.values());

  // Removed current user fetching
  // const currentUser = clerkId ? await prisma.user.findUnique({ where: { clerkid: clerkId } }) : null;

  // Removed combining logic
  // let projectMembers: User[] = [...assignedUsers];
  // if (currentUser && !projectMembers.some((u) => u.id === currentUser.id)) {
  //   projectMembers.push(currentUser);
  // }

  // --- Error Handling ---
  if (!project) {
    return (
      <div className="p-6 text-center text-neutral-400">Project not found.</div>
    );
  }
  // TODO: Add better error handling for tasks/videos if needed

  const currentProjectUser = project.WorkSpace?.User;
  const plan = currentProjectUser?.subscription?.plan || "FREE";

  if (!currentProjectUser) {
    // Handle case where the project creator (workspace owner) is missing
    // This might be an error state or you might assign a default user/plan
    console.error(
      `Project ${projectId} has no associated workspace owner user.`
    );
    return (
      <div className="p-6 text-center text-destructive">
        Error: Project owner not found.
      </div>
    );
  }

  // --- Rendering ---
  return (
    <div className="flex flex-col h-full">
      {/* Pass the combined list to members prop */}
      <ProjectHeader
        project={project as ProjectWithDetails}
        members={combinedMembers}
        plan={plan} // Pass plan to header
      />

      <div className="flex-grow flex flex-col overflow-hidden mt-4">
        <ProjectViewManager
          initialTasks={tasks}
          projectId={projectId}
          workspaceId={workspaceId}
          currentUser={currentProjectUser} // Pass the non-null user
          plan={plan} // Pass the determined plan
        />
      </div>
    </div>
  );
};

export default ProjectDetailPage;
