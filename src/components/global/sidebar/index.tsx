"use client";
import { getWorkSpaces } from "@/actions/workspace";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import { NotificationProps, WorkspaceProps } from "@/types/index.type";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Modal from "../modal";
import {
  Menu,
  PlusCircle,
  ChevronDown,
  Folder,
  LayoutGrid,
  List,
} from "lucide-react";
import Search from "../search";
import { MENU_ITEMS } from "@/constants";
import { Project } from "@prisma/client";
import SidebarItem from "./sidebar-item";
import { getNotifications } from "@/actions/user";
import { useQueryData } from "@/hooks/useQueryData";
import WorkspacePlaceholder from "./workspace-placeholder";
import GlobalCard from "../global-card";
import { Button } from "@/components/ui/button";
import Loader from "../loader";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import InfoBar from "../info-bar";
import { useDispatch } from "react-redux";
import { WORKSPACES } from "@/redux/slices/workspaces";
import PaymentButton from "../payment-button";
import Link from "next/link";
import { getProjectsByWorkspaceId } from "@/actions/project";
import { TaskList } from "@/components/icons";
import { cn } from "@/lib/utils";
import WorkspaceForm from "@/components/forms/workspace-form";
import ProjectForm from "@/components/forms/project-form";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Props = {
  activeWorkspaceId: string;
};

const Sidebar = ({ activeWorkspaceId }: Props) => {
  const router = useRouter();
  const pathName = usePathname();
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const dispatch = useDispatch();

  const pathSegments = pathName.split("/");
  const projectId =
    pathSegments.includes("projects") && pathSegments.length > 4
      ? pathSegments[4]
      : null;

  const { data, isFetched, refetch } = useQueryData(
    ["user-workspaces"],
    getWorkSpaces
  );
  const menuItems = MENU_ITEMS(activeWorkspaceId);

  const { data: notifications } = useQueryData(
    ["user-notifications"],
    getNotifications
  );

  const { data: projectsData, isLoading: projectsLoading } = useQueryData(
    ["workspace-projects", activeWorkspaceId],
    () => getProjectsByWorkspaceId(activeWorkspaceId),
    { enabled: !!activeWorkspaceId }
  );

  const { data: workspace } = data as WorkspaceProps;
  const { data: count } = notifications as NotificationProps;
  const { data: projects } = (projectsData || {}) as { data?: Project[] };

  const onChangeActiveWorkspace = (value: string) => {
    router.push(`/dashboard/${value}`);
  };
  const currentWorkspace = workspace?.workspace?.find(
    (s) => s.id === activeWorkspaceId
  );

  if (isFetched && workspace) {
    dispatch(WORKSPACES({ workspaces: workspace.workspace }));
  }

  const SidebarContent = () => (
    <div
      className={cn(
        "bg-[#111111] flex-none relative p-4 h-full flex flex-col gap-4 items-center overflow-hidden w-[250px]"
      )}
    >
      {/* Fixed Header */}
      <div className="flex-shrink-0 w-full z-10 bg-[#111111]">
        <div className="flex gap-2 justify-center items-center mb-4 ">
          <Link href="/" className="flex gap-2 items-center">
            <span className="text-2xl whitespace-pre">Actlify.</span>
          </Link>
        </div>
        <Select
          defaultValue={activeWorkspaceId}
          onValueChange={onChangeActiveWorkspace}
          disabled={!workspace || workspace.workspace.length === 0}
        >
          <SelectTrigger
            className={cn(
              "text-neutral-400 bg-transparent border-neutral-700 hover:border-neutral-600 w-full"
            )}
          >
            <span>
              <SelectValue placeholder="Select a workspace" />
            </span>
          </SelectTrigger>
          <SelectContent className="bg-neutral-900 border-neutral-700 text-neutral-300 z-[60]">
            <SelectGroup>
              <SelectLabel>Workspaces</SelectLabel>
              <Separator />
              {workspace?.workspace?.map((ws) => (
                <SelectItem
                  key={ws.id}
                  value={ws.id}
                  className="hover:bg-neutral-800 focus:bg-neutral-700"
                >
                  {ws.name}
                </SelectItem>
              ))}
              {/* Only show New Workspace button for PRO plan */}
              {workspace?.subscription?.plan === "PRO" && (
                <Modal
                  trigger={
                    <Button
                      variant="outline"
                      className="w-full mt-2 hover:bg-neutral-700/40 text-neutral-400 hover:text-neutral-100"
                    >
                      <PlusCircle size={15} className="mr-2" />
                      New Workspace
                    </Button>
                  }
                  title={"Create New Workspace"} // Always this title now when shown
                  description={"Enter a name for your new workspace."} // Always this description
                >
                  {/* Form is always shown when modal is triggered (since it's PRO only) */}
                  <WorkspaceForm onSuccess={() => refetch()} />
                </Modal>
              )}
              {/* Member Workspaces List */}
              {workspace?.members?.length > 0 &&
                workspace.members.map(
                  (member) =>
                    member.WorkSpace && (
                      <SelectItem
                        key={member.WorkSpace.id}
                        value={member.WorkSpace.id}
                        className="hover:bg-neutral-800 focus:bg-neutral-700"
                      >
                        {member.WorkSpace.name}
                      </SelectItem>
                    )
                )}
            </SelectGroup>
          </SelectContent>
        </Select>
        {currentWorkspace?.type === "PUBLIC" &&
          workspace?.subscription?.plan === "PRO" && (
            <Modal
              trigger={
                <span className="text-sm cursor-pointer flex items-center justify-center bg-neutral-800/90  hover:bg-neutral-800/60 w-full rounded-sm p-[5px] gap-2 mt-2">
                  <PlusCircle
                    size={15}
                    className="text-neutral-800/90 fill-neutral-500"
                  />
                  <span className="text-neutral-400 font-semibold text-xs">
                    Invite To Workspace
                  </span>
                </span>
              }
              title="Invite To Workspace"
              description="Invite other users to your workspace"
            >
              <Search workspaceId={activeWorkspaceId} />
            </Modal>
          )}
      </div>

      {/* Scrollable Menu Area */}
      <div className="flex-grow w-full overflow-y-auto mt-4 custom-scrollbar">
        <p
          className={cn(
            "w-full text-xs uppercase text-neutral-500 font-semibold tracking-wider mb-2 px-3"
          )}
        >
          Menu
        </p>
        <nav className="w-full">
          <ul>
            {menuItems.map((item) => (
              <React.Fragment key={item.title}>
                <SidebarItem
                  href={item.href}
                  icon={item.icon}
                  selected={pathName === item.href}
                  title={item.title}
                  notifications={
                    item.title === "Notifications"
                      ? count?._count?.notification || 0
                      : undefined
                  }
                />
                {/* Move Projects Dropdown here, after 'My Library' */}
                {item.title === "My Library" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      {/* Styled like a SidebarItem */}
                      <Button
                        variant="ghost"
                        className="w-full flex items-center justify-start rounded-md text-sm font-medium text-neutral-400 hover:bg-neutral-700/40 hover:text-neutral-100 px-3 py-2"
                      >
                        <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center mr-3">
                          <List size={16} className="text-neutral-500" />
                        </span>
                        <span
                          className={cn("flex-grow whitespace-pre text-left")}
                        >
                          Projects
                        </span>
                        <ChevronDown
                          size={16}
                          className={cn(
                            "transition-transform duration-200 ml-auto"
                          )}
                        />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[225px] ml-2 bg-neutral-900 border-neutral-700 text-neutral-300 z-[60]">
                      {/* Projects List */}
                      <DropdownMenuLabel>Your Projects</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {projectsLoading ? (
                        <DropdownMenuItem disabled className="text-neutral-500">
                          Loading...
                        </DropdownMenuItem>
                      ) : projects && projects.length > 0 ? (
                        projects.map((project) => (
                          <DropdownMenuItem
                            key={project.id}
                            className="hover:bg-neutral-800 focus:bg-neutral-700 cursor-pointer"
                            onSelect={() =>
                              router.push(
                                `/dashboard/${activeWorkspaceId}/projects/${project.id}`
                              )
                            }
                          >
                            {/* Optionally add Folder icon here: <Folder size={16} className="mr-2" /> */}
                            {project.name}
                          </DropdownMenuItem>
                        ))
                      ) : (
                        <DropdownMenuItem disabled className="text-neutral-500">
                          No projects yet.
                        </DropdownMenuItem>
                      )}
                      {/* New Project Item */}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="hover:bg-neutral-800 focus:bg-neutral-700 cursor-pointer"
                        onSelect={() => setIsNewProjectModalOpen(true)} // Open modal
                      >
                        <PlusCircle size={16} className="mr-2" />
                        New Project
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </React.Fragment>
            ))}
            {/* Projects DropdownMenu is now moved inside the map loop */}
          </ul>

          {/* Modal for New Project needs to stay outside the loop/dropdown, but controlled by state */}
          <Modal
            trigger={<></>} // Provide empty fragment as trigger
            open={isNewProjectModalOpen}
            onOpenChange={setIsNewProjectModalOpen}
            title="Create New Project"
            description="Enter a name for your new project."
          >
            <ProjectForm
              workspaceId={activeWorkspaceId}
              onSuccess={() => {
                setIsNewProjectModalOpen(false);
              }}
            />
          </Modal>
        </nav>
        <Separator className={cn("my-4 bg-neutral-700")} />
        {/* Workspaces Section */}
        <p
          className={cn(
            "w-full text-xs uppercase text-neutral-500 font-semibold tracking-wider mt-6 mb-2 px-3"
          )}
        >
          Workspaces
        </p>
        <nav className="w-full">
          <ul className="overflow-y-auto overflow-x-hidden custom-scrollbar fade-layer">
            {/* Owned Non-Personal Workspaces */}
            {workspace?.workspace
              ?.filter((ws) => ws.type !== "PERSONAL")
              .map((item) => (
                <SidebarItem
                  href={`/dashboard/${item.id}`}
                  selected={pathName === `/dashboard/${item.id}`}
                  title={item.name}
                  key={item.name}
                  icon={
                    <WorkspacePlaceholder>
                      {item.name.charAt(0)}
                    </WorkspacePlaceholder>
                  }
                />
              ))}
            {/* Member Workspaces */}
            {workspace?.members?.map((item) => (
              <SidebarItem
                href={`/dashboard/${item.WorkSpace.id}`}
                selected={pathName === `/dashboard/${item.WorkSpace.id}`}
                title={item.WorkSpace.name}
                key={item.WorkSpace.name}
                icon={
                  <WorkspacePlaceholder>
                    {item.WorkSpace.name.charAt(0)}
                  </WorkspacePlaceholder>
                }
              />
            ))}

            {/* Conditional Upgrade Message */}
            {workspace?.subscription?.plan === "FREE" &&
              workspace?.workspace?.filter((ws) => ws.type !== "PERSONAL")
                .length === 0 &&
              workspace?.members?.length === 0 && (
                <li className="px-3 py-2 text-center text-xs text-neutral-500">
                  {"Upgrade to Pro to create more workspaces."}
                </li>
              )}

            {/* Message if truly no workspaces exist */}
            {workspace?.workspace?.length === 0 &&
              workspace?.members?.length === 0 &&
              workspace?.subscription?.plan !== "FREE" && (
                <li className="px-3 py-2 text-center text-xs text-neutral-500">
                  {"No workspaces found."}
                </li>
              )}
          </ul>
        </nav>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 w-full mt-auto">
        <Separator className={cn("my-4 bg-neutral-700")} />

        {/* Conditional Upgrade/Status Card based on Plan */}
        {(() => {
          // Explicitly cast or check the plan value as a string
          const plan = workspace?.subscription?.plan as string | undefined;
          switch (plan) {
            case "FREE": // Use string literals for comparison
              return (
                <div className={cn("opacity-100")}>
                  <GlobalCard
                    title="Upgrade to Pro"
                    description="Unlock AI features like transcription, AI summary, and more."
                    footer={
                      <PaymentButton
                        tierId="pro"
                        frequency="monthly"
                        buttonText="Upgrade"
                      />
                    }
                  />
                </div>
              );
            case "PRO": // Use string literals for comparison
              return (
                <div className={cn("opacity-100")}>
                  <GlobalCard
                    title="Upgrade to Business"
                    description="Get advanced integrations, custom AI, API access, and more."
                    footer={
                      <PaymentButton
                        tierId="business"
                        frequency="monthly"
                        buttonText="Upgrade"
                      />
                    }
                  />
                </div>
              );
            case "BUSINESS": // Use string literals for comparison
              return (
                <div className={cn("opacity-100 px-3 py-2 text-center")}>
                  <GlobalCard
                    title="Business Plan Active"
                    description="You have access to advanced features. Need even more?"
                    // Optionally link to Enterprise contact or show a different message
                    footer={
                      <Link href="/contact-sales" passHref>
                        <Button variant="outline" className="w-full">
                          Contact Sales
                        </Button>
                      </Link>
                    }
                  />
                </div>
              );
            case "ENTERPRISE": // Use string literals for comparison
              return (
                <div className={cn("opacity-100 px-3 py-2 text-center")}>
                  <p className="text-sm text-neutral-400">Enterprise Plan</p>
                </div>
              );
            default:
              return null;
          }
        })()}
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden md:block">
        <SidebarContent />
      </div>
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu />
            </Button>
          </SheetTrigger>
        </Sheet>
      </div>
    </>
  );
};

export default Sidebar;
