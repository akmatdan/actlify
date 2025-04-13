"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Search, Plus, Calendar, Edit, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { getWorkSpaces } from "@/actions/workspace";
import { useQueryData } from "@/hooks/useQueryData";
import { WorkspaceProps } from "@/types/index.type";
import { Check, CheckCircle2 } from "lucide-react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";

type Workspace = {
  id: string;
  name: string;
  type: "PUBLIC" | "PERSONAL";
};

type MemberWorkspace = {
  WorkSpace: Workspace;
};

type WorkspaceMember = {
  id: string;
  User: {
    id: string;
    firstname?: string;
    lastname?: string;
    image?: string;
    email?: string;
  };
};

type Task = {
  id: string;
  title: string;
  description?: string;
  priority: "High" | "Medium" | "Low";
  status: "To Do" | "In Progress" | "In Review" | "Completed";
  dueDate: string;
  assignedTo?: string[];
  comments?: number;
  views?: number;
  progress?: number;
  confidence?: string;
  fromSuggestion?: boolean;
  context?: string;
  timestamp?: string | null;
  videoId?: string;
};

export default function TasksPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const workspaceId = params.workspaceId as string;
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentDate] = useState(new Date());
  const formattedDate = currentDate.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const { data, isFetched } = useQueryData(["user-workspaces"], getWorkSpaces);
  const [workspaceName, setWorkspaceName] = useState("Loading workspace...");
  const [showTaskCreatedDialog, setShowTaskCreatedDialog] = useState(false);
  const [newlyAddedTasks, setNewlyAddedTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [workspaceMembers, setWorkspaceMembers] = useState<WorkspaceMember[]>(
    []
  );
  const [workspaceType, setWorkspaceType] = useState<"PUBLIC" | "PERSONAL">(
    "PERSONAL"
  );
  const [workspaceOwner, setWorkspaceOwner] = useState<{
    firstname?: string;
    lastname?: string;
    image?: string;
  } | null>(null);
  const { user: clerkUser, isLoaded: isClerkLoaded } = useUser();

  // Function to fetch workspace tasks from API
  const fetchWorkspaceTasks = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `/api/workspaces/${workspaceId}/tasks-api`
      );

      if (response.data && response.data.tasks) {
        // Transform API response to match Task type
        const apiTasks = response.data.tasks.map((task: any) => ({
          id: task.id,
          title: task.title,
          description: task.description,
          priority: task.priority as "High" | "Medium" | "Low",
          status: task.status as
            | "To Do"
            | "In Progress"
            | "In Review"
            | "Completed",
          dueDate: new Date(task.dueDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          videoId: task.videoId,
          confidence: task.confidence,
          fromSuggestion: task.fromSuggestion,
          timestamp: task.timestamp,
          context: task.description, // Using description as context for now
        }));

        setTasks(apiTasks);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
      // Keep mock tasks if API fails
    } finally {
      setIsLoading(false);
    }
  };

  // Function to fetch workspace members
  const fetchWorkspaceMembers = async () => {
    try {
      // Debug logging for Clerk user
      console.log("Clerk user data:", isClerkLoaded, clerkUser);

      // Force adding current user avatar regardless of workspace type
      if (isClerkLoaded && clerkUser) {
        console.log("Adding current user to workspace members");
        setWorkspaceMembers([
          {
            id: "self",
            User: {
              id: "self",
              firstname: clerkUser.firstName || "",
              lastname: clerkUser.lastName || "",
              image: clerkUser.imageUrl || "",
            },
          },
        ]);
      }

      // First try to get workspace type from cached data
      if (isFetched && data) {
        const workspaceData = (data as WorkspaceProps).data?.workspace || [];
        const currentWorkspace = workspaceData.find(
          (ws: Workspace) => ws.id === workspaceId
        );

        if (currentWorkspace) {
          console.log(
            "Setting workspace type from cached data:",
            currentWorkspace.type
          );
          setWorkspaceType(currentWorkspace.type);

          // Use direct Clerk user object instead of calling a hook inside a function
          if (isClerkLoaded && clerkUser) {
            setWorkspaceOwner({
              firstname: clerkUser.firstName || "",
              lastname: clerkUser.lastName || "",
              image: clerkUser.imageUrl || "",
            });
          }
        }
      }

      // Try to fetch from API (for member data)
      const response = await axios.get(
        `/api/workspaces/${workspaceId}/members`
      );
      if (response.data && response.data.success) {
        console.log("Workspace members API response:", response.data);
        setWorkspaceMembers(response.data.members || []);
        setWorkspaceType(response.data.workspaceType || "PERSONAL");
        setWorkspaceOwner(response.data.owner || null);

        // If no members and it's your workspace, add yourself
        if (
          response.data.members.length === 0 &&
          isClerkLoaded &&
          clerkUser &&
          clerkUser.id === response.data.owner?.clerkid
        ) {
          setWorkspaceMembers([
            {
              id: "self",
              User: {
                id: "self",
                firstname: clerkUser.firstName || "",
                lastname: clerkUser.lastName || "",
                image: clerkUser.imageUrl || "",
              },
            },
          ]);
        }
      }
    } catch (error) {
      console.error("Error fetching workspace members:", error);

      // Fallback with Clerk user data
      if (isClerkLoaded && clerkUser) {
        setWorkspaceMembers([
          {
            id: "self",
            User: {
              id: "self",
              firstname: clerkUser.firstName || "",
              lastname: clerkUser.lastName || "",
              image: clerkUser.imageUrl || "",
            },
          },
        ]);
      }

      // Fallback: If API fails, try to get workspace type from cached data again
      if (isFetched && data) {
        const workspaceData = (data as WorkspaceProps).data?.workspace || [];
        const memberWorkspaces = (data as WorkspaceProps).data?.members || [];

        // Check owned workspaces
        const currentWorkspace = workspaceData.find(
          (ws: Workspace) => ws.id === workspaceId
        );

        if (currentWorkspace) {
          console.log(
            "Setting workspace type from fallback data:",
            currentWorkspace.type
          );
          setWorkspaceType(currentWorkspace.type);
        } else {
          // Check member workspaces
          const memberWorkspace = memberWorkspaces.find(
            (member: MemberWorkspace) =>
              member.WorkSpace && member.WorkSpace.id === workspaceId
          );

          if (memberWorkspace && memberWorkspace.WorkSpace) {
            console.log(
              "Setting workspace type from member data:",
              memberWorkspace.WorkSpace.type
            );
            setWorkspaceType(memberWorkspace.WorkSpace.type);
          }
        }
      }
    }
  };

  // Fetch tasks and members when the workspace ID changes
  useEffect(() => {
    if (workspaceId) {
      fetchWorkspaceTasks();
      fetchWorkspaceMembers();
    }
  }, [workspaceId]);

  // Parse suggested tasks from URL if present
  useEffect(() => {
    const suggestions = searchParams.get("suggestions");
    if (suggestions) {
      try {
        const parsedSuggestions = JSON.parse(
          decodeURIComponent(suggestions)
        ) as {
          tasks: Array<{
            id: string;
            text: string;
            confidence: string;
            context?: string;
            timestamp?: string | null;
          }>;
        };

        if (parsedSuggestions.tasks && parsedSuggestions.tasks.length > 0) {
          const suggestedTasks = parsedSuggestions.tasks.map((suggestion) => {
            // Convert the suggested task to the Task type
            const priority: "High" | "Medium" | "Low" =
              suggestion.confidence.includes("High") ? "High" : "Medium";

            return {
              id: suggestion.id,
              title: suggestion.text,
              description: `Task suggested by AI from video analysis.`,
              priority,
              status: "To Do" as
                | "To Do"
                | "In Progress"
                | "In Review"
                | "Completed",
              dueDate: new Date(
                Date.now() + 7 * 24 * 60 * 60 * 1000
              ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }),
              confidence: suggestion.confidence,
              fromSuggestion: true,
              context: suggestion.context,
              timestamp: suggestion.timestamp,
            } as Task;
          });

          setNewlyAddedTasks(suggestedTasks);

          // Instead of just adding to state, create the tasks in the backend
          // This will make the tasks persist and appear in AI suggested column
          const createSuggestedTasks = async () => {
            try {
              // Create each task via API
              for (const task of suggestedTasks) {
                await axios.post(`/api/workspaces/${workspaceId}/tasks-api`, {
                  title: task.title,
                  description: task.description,
                  priority: task.priority,
                  videoId: searchParams.get("videoId") || undefined,
                  timestamp: task.timestamp,
                  confidence: task.confidence,
                });
              }

              // Refetch all tasks to include the newly created ones
              await fetchWorkspaceTasks();
              setShowTaskCreatedDialog(true);
            } catch (error) {
              console.error("Error creating suggested tasks:", error);
              // Add to local state as fallback
              setTasks((prev) => [...prev, ...suggestedTasks]);
            }
          };

          createSuggestedTasks();

          // Remove suggestions from URL after processing
          const params = new URLSearchParams(searchParams.toString());
          params.delete("suggestions");
          router.replace(
            `/dashboard/${workspaceId}/tasks?${params.toString()}`
          );
        }
      } catch (error) {
        console.error("Error parsing suggestions:", error);
      }
    }
  }, [searchParams, workspaceId, router]);

  useEffect(() => {
    if (isFetched && data) {
      const workspaceData = (data as WorkspaceProps).data?.workspace || [];
      const currentWorkspace = workspaceData.find(
        (ws: Workspace) => ws.id === workspaceId
      );

      if (currentWorkspace) {
        setWorkspaceName(currentWorkspace.name);
      } else {
        // Check for member workspaces
        const memberWorkspaces = (data as WorkspaceProps).data?.members || [];
        const memberWorkspace = memberWorkspaces.find(
          (member: MemberWorkspace) =>
            member.WorkSpace && member.WorkSpace.id === workspaceId
        );

        if (memberWorkspace && memberWorkspace.WorkSpace) {
          setWorkspaceName(memberWorkspace.WorkSpace.name);
        }
      }
    }
  }, [isFetched, data, workspaceId]);

  const todoTasks = tasks.filter((task) => task.status === "To Do");
  const inProgressTasks = tasks.filter((task) => task.status === "In Progress");
  const inReviewTasks = tasks.filter((task) => task.status === "In Review");

  const priorityClasses = {
    High: "bg-red-500/10 text-red-500 border-red-500/20",
    Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Low: "bg-green-500/10 text-green-500 border-green-500/20",
  };

  // Helper function to get initials from name
  const getInitials = (firstname?: string, lastname?: string) => {
    if (!firstname && !lastname) return "U";
    return `${firstname ? firstname[0] : ""}${lastname ? lastname[0] : ""}`;
  };

  return (
    <div className="w-full h-full bg-black text-white rounded-lg shadow-lg border border-zinc-900">
      <div className="flex flex-col h-full">
        {/* Task Created Success Dialog */}
        {showTaskCreatedDialog && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-lg max-w-md w-full">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                </div>
                <h2 className="text-xl font-semibold mb-2">
                  Tasks Created Successfully
                </h2>
                <p className="text-zinc-400 mb-4">
                  {newlyAddedTasks.length} task
                  {newlyAddedTasks.length !== 1 ? "s" : ""} have been added to
                  your workspace from video suggestions.
                </p>
                <div className="max-h-48 overflow-y-auto w-full mb-4">
                  {newlyAddedTasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-zinc-800 p-3 rounded-md mb-2 text-left flex items-center"
                    >
                      <div className="h-5 w-5 rounded-full bg-green-500/20 flex items-center justify-center mr-3">
                        <Check className="h-3 w-3 text-green-500" />
                      </div>
                      <div className="text-sm">{task.title}</div>
                    </div>
                  ))}
                </div>
                <Button
                  onClick={() => setShowTaskCreatedDialog(false)}
                  className="w-full"
                >
                  Continue to Tasks
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-zinc-400 text-sm">
              <span>Workspaces</span>
              <span>/</span>
              <span>{workspaceName}</span>
            </div>
            <div className="flex-1 ml-10 text-zinc-400 text-xs">
              Last update on {formattedDate}
            </div>
          </div>
        </div>

        {/* Workspace Title */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-semibold">{workspaceName}</h1>
            <Button variant="ghost" size="icon" className="ml-2">
              <Edit className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center space-x-4">
            {/* Always show current user avatar */}
            <div className="flex -space-x-2">
              {isClerkLoaded && clerkUser && (
                <Avatar className="border-2 border-black w-8 h-8">
                  {clerkUser.imageUrl ? (
                    <AvatarImage src={clerkUser.imageUrl} alt="Your avatar" />
                  ) : (
                    <AvatarFallback className="bg-rose-500">
                      {(clerkUser.firstName && clerkUser.firstName[0]) || ""}
                      {(clerkUser.lastName && clerkUser.lastName[0]) || ""}
                    </AvatarFallback>
                  )}
                </Avatar>
              )}

              {/* Show additional members for PUBLIC workspaces */}
              {workspaceType === "PUBLIC" &&
                workspaceMembers.length > 1 &&
                workspaceMembers
                  .filter((member) => member.id !== "self") // Filter out the current user we added manually
                  .slice(0, 3) // Show up to 3 additional members
                  .map((member, index) => (
                    <Avatar
                      key={member.id}
                      className="border-2 border-black w-8 h-8"
                    >
                      {member.User.image ? (
                        <AvatarImage
                          src={member.User.image}
                          alt={`${member.User.firstname}'s avatar`}
                        />
                      ) : (
                        <AvatarFallback
                          className={
                            index % 3 === 0
                              ? "bg-blue-500"
                              : index % 3 === 1
                              ? "bg-emerald-500"
                              : "bg-yellow-500"
                          }
                        >
                          {(member.User.firstname &&
                            member.User.firstname[0]) ||
                            ""}
                          {(member.User.lastname && member.User.lastname[0]) ||
                            ""}
                        </AvatarFallback>
                      )}
                    </Avatar>
                  ))}

              {workspaceType === "PUBLIC" && workspaceMembers.length > 4 && (
                <Avatar className="border-2 border-black w-8 h-8 bg-zinc-800 text-zinc-300 flex items-center justify-center">
                  <span className="text-xs">
                    +{workspaceMembers.length - 4}
                  </span>
                </Avatar>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                className="border-zinc-700 bg-zinc-800/50"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Board
              </Button>
              <Button variant="ghost" size="icon">
                <div className="w-8 h-8 flex items-center justify-center rounded-md border border-zinc-700">
                  ★
                </div>
              </Button>
              <Button
                variant="outline"
                className="border-zinc-700 bg-zinc-800/50"
              >
                <Plus className="h-4 w-4 mr-2" />
                Invite Member
              </Button>
              <Button variant="ghost" size="icon">
                <div className="w-8 h-8 flex items-center justify-center rounded-md border border-zinc-700">
                  ⋮
                </div>
              </Button>
            </div>
          </div>
        </div>

        {/* Board */}
        <div className="grid grid-cols-3 gap-6 p-4 flex-1 overflow-auto">
          {/* To Do Column */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium text-lg">To Do</h2>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {todoTasks.map((task) => (
                <Card
                  key={task.id}
                  className={cn(
                    "bg-zinc-900 border border-zinc-800 shadow-sm",
                    task.fromSuggestion && "border-l-4 border-l-purple-500"
                  )}
                >
                  <CardContent className="p-4">
                    {task.title === "New Task" ? (
                      <div className="space-y-4">
                        <div className="text-lg font-medium">{task.title}</div>
                        <p className="text-zinc-400 text-sm">
                          {task.description}
                        </p>
                        <div className="bg-zinc-800 p-4 rounded-md flex justify-center">
                          <div className="flex flex-col items-center">
                            <div className="mb-2 opacity-60">
                              <svg
                                width="100"
                                height="80"
                                viewBox="0 0 100 80"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <rect
                                  x="10"
                                  y="10"
                                  width="25"
                                  height="25"
                                  rx="3"
                                  fill="#4C4C4C"
                                />
                                <rect
                                  x="40"
                                  y="10"
                                  width="50"
                                  height="10"
                                  rx="3"
                                  fill="#4C4C4C"
                                />
                                <rect
                                  x="40"
                                  y="25"
                                  width="30"
                                  height="10"
                                  rx="3"
                                  fill="#4C4C4C"
                                />
                                <rect
                                  x="10"
                                  y="45"
                                  width="25"
                                  height="25"
                                  rx="3"
                                  fill="#4C4C4C"
                                />
                                <rect
                                  x="40"
                                  y="45"
                                  width="50"
                                  height="10"
                                  rx="3"
                                  fill="#4C4C4C"
                                />
                                <rect
                                  x="40"
                                  y="60"
                                  width="30"
                                  height="10"
                                  rx="3"
                                  fill="#4C4C4C"
                                />
                              </svg>
                            </div>
                            <Button className="bg-zinc-700 hover:bg-zinc-600 rounded-md px-4 py-2 text-center w-full">
                              <Plus className="h-4 w-4 mr-2" />
                              Add New Task
                            </Button>
                          </div>
                        </div>
                        <div className="text-sm text-zinc-400">
                          <p>See more.</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            className={cn(
                              "text-xs font-normal",
                              priorityClasses[task.priority]
                            )}
                          >
                            {task.priority}
                          </Badge>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1 text-zinc-400" />
                            <span className="text-xs text-zinc-400">
                              {task.dueDate}
                            </span>
                          </div>
                        </div>
                        <div className="mb-2">
                          <h3 className="text-base font-medium">
                            {task.title}
                          </h3>
                        </div>
                        <p className="text-zinc-400 text-sm mb-4">
                          {task.description}
                        </p>

                        {task.fromSuggestion && (
                          <div className="mb-4 bg-purple-500/10 rounded-md p-3 border border-purple-500/20">
                            <div className="flex items-center mb-2">
                              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                                AI Suggested
                              </Badge>
                              {task.confidence && (
                                <Badge className="ml-2 bg-zinc-700/50 text-zinc-400 border-zinc-600">
                                  {task.confidence} Confidence
                                </Badge>
                              )}
                            </div>
                            {task.context && (
                              <div className="text-sm text-zinc-400">
                                <span className="font-medium text-zinc-300">
                                  Context:
                                </span>{" "}
                                {task.context}
                              </div>
                            )}
                            {task.timestamp && (
                              <div className="text-sm text-zinc-400 mt-1">
                                <span className="font-medium text-zinc-300">
                                  Timestamp:
                                </span>{" "}
                                {task.timestamp}
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {task.assignedTo?.map((user, i) => (
                              <Avatar
                                key={i}
                                className="border-2 border-zinc-900 w-8 h-8"
                              >
                                <AvatarFallback
                                  className={
                                    i % 3 === 0
                                      ? "bg-rose-500"
                                      : i % 3 === 1
                                      ? "bg-yellow-500"
                                      : "bg-emerald-500"
                                  }
                                >
                                  {user.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium text-lg">In Progress</h2>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {inProgressTasks.map((task) => (
                <Card
                  key={task.id}
                  className={cn(
                    "bg-zinc-900 border border-zinc-800 shadow-sm",
                    task.fromSuggestion && "border-l-4 border-l-purple-500"
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        className={cn(
                          "text-xs font-normal",
                          priorityClasses[task.priority]
                        )}
                      >
                        {task.priority}
                      </Badge>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-zinc-400" />
                        <span className="text-xs text-zinc-400">
                          {task.dueDate}
                        </span>
                      </div>
                    </div>
                    <div className="mb-2">
                      <h3 className="text-base font-medium">{task.title}</h3>
                    </div>
                    <p className="text-zinc-400 text-sm mb-4">
                      {task.description}
                    </p>

                    {task.fromSuggestion && (
                      <div className="mb-4 bg-purple-500/10 rounded-md p-3 border border-purple-500/20">
                        <div className="flex items-center mb-2">
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                            AI Suggested
                          </Badge>
                          {task.confidence && (
                            <Badge className="ml-2 bg-zinc-700/50 text-zinc-400 border-zinc-600">
                              {task.confidence} Confidence
                            </Badge>
                          )}
                        </div>
                        {task.context && (
                          <div className="text-sm text-zinc-400">
                            <span className="font-medium text-zinc-300">
                              Context:
                            </span>{" "}
                            {task.context}
                          </div>
                        )}
                        {task.timestamp && (
                          <div className="text-sm text-zinc-400 mt-1">
                            <span className="font-medium text-zinc-300">
                              Timestamp:
                            </span>{" "}
                            {task.timestamp}
                          </div>
                        )}
                      </div>
                    )}

                    {task.progress && (
                      <div className="mb-4">
                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${task.progress * 100}%` }}
                          />
                        </div>
                        <div className="text-xs text-right mt-1 text-zinc-400">
                          {(Math.round(task.progress * 100) / 100) * 8}/{8}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {task.assignedTo?.map((user, i) => (
                          <Avatar
                            key={i}
                            className="border-2 border-zinc-900 w-8 h-8"
                          >
                            <AvatarFallback
                              className={
                                i % 3 === 0
                                  ? "bg-rose-500"
                                  : i % 3 === 1
                                  ? "bg-yellow-500"
                                  : "bg-emerald-500"
                              }
                            >
                              {user.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                        {task.assignedTo && task.assignedTo.length > 2 && (
                          <Avatar className="border-2 border-zinc-900 w-8 h-8 bg-zinc-800 text-zinc-300 flex items-center justify-center">
                            <span className="text-xs">
                              +{task.assignedTo.length - 2}
                            </span>
                          </Avatar>
                        )}
                      </div>

                      {task.comments && task.views && (
                        <div className="flex items-center text-zinc-400 space-x-4">
                          <div className="flex items-center text-xs">
                            <svg
                              className="h-3.5 w-3.5 mr-1"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M8 12H8.01M12 12H12.01M16 12H16.01M21 12C21 16.418 16.97 20 12 20C10.5286 20 9.14053 19.6916 7.91178 19.1414L3 20L4.5 16.2676C3.56858 15.0141 3 13.562 3 12C3 7.582 7.03 4 12 4C16.97 4 21 7.582 21 12Z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            {task.comments}
                          </div>
                          <div className="flex items-center text-xs">
                            <svg
                              className="h-3.5 w-3.5 mr-1"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M12.0004 5C7.52281 5 3.73253 7.94288 2.45825 12C3.73253 16.0571 7.52281 19 12.0004 19C16.478 19 20.2683 16.0571 21.5426 12C20.2683 7.94288 16.478 5 12.0004 5Z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            {task.views}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* In Review Column */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium text-lg">In Review</h2>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {inReviewTasks.map((task) => (
                <Card
                  key={task.id}
                  className={cn(
                    "bg-zinc-900 border border-zinc-800 shadow-sm",
                    task.fromSuggestion && "border-l-4 border-l-purple-500"
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        className={cn(
                          "text-xs font-normal",
                          priorityClasses[task.priority]
                        )}
                      >
                        {task.priority}
                      </Badge>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-zinc-400" />
                        <span className="text-xs text-zinc-400">
                          {task.dueDate}
                        </span>
                      </div>
                    </div>
                    <div className="mb-2">
                      <h3 className="text-base font-medium">{task.title}</h3>
                    </div>
                    <p className="text-zinc-400 text-sm mb-4">
                      {task.description}
                    </p>

                    {task.fromSuggestion && (
                      <div className="mb-4 bg-purple-500/10 rounded-md p-3 border border-purple-500/20">
                        <div className="flex items-center mb-2">
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                            AI Suggested
                          </Badge>
                          {task.confidence && (
                            <Badge className="ml-2 bg-zinc-700/50 text-zinc-400 border-zinc-600">
                              {task.confidence} Confidence
                            </Badge>
                          )}
                        </div>
                        {task.context && (
                          <div className="text-sm text-zinc-400">
                            <span className="font-medium text-zinc-300">
                              Context:
                            </span>{" "}
                            {task.context}
                          </div>
                        )}
                        {task.timestamp && (
                          <div className="text-sm text-zinc-400 mt-1">
                            <span className="font-medium text-zinc-300">
                              Timestamp:
                            </span>{" "}
                            {task.timestamp}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {task.assignedTo?.map((user, i) => (
                          <Avatar
                            key={i}
                            className="border-2 border-zinc-900 w-8 h-8"
                          >
                            <AvatarFallback
                              className={
                                i % 3 === 0
                                  ? "bg-rose-500"
                                  : i % 3 === 1
                                  ? "bg-blue-500"
                                  : "bg-emerald-500"
                              }
                            >
                              {user.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
