import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

type Props = {
  href?: string;
  icon: React.ReactNode;
  title: string;
  selected?: boolean;
  notifications?: number;
  isSubItem?: boolean;
  onClick?: () => void;
  chevron?: React.ReactNode;
  textClassName?: string;
};

const SidebarItem = ({
  href,
  icon,
  selected,
  title,
  notifications,
  isSubItem,
  onClick,
  chevron,
  textClassName,
}: Props) => {
  const baseClasses =
    "flex items-center rounded-md text-sm font-medium transition-colors duration-200 ease-in-out";
  const hoverClasses =
    "hover:bg-neutral-700/40 hover:text-neutral-100 text-neutral-400";
  const selectedClasses =
    selected && href ? "bg-neutral-700/60 text-white" : "";
  const layoutClasses = "justify-start";
  const paddingClasses = "px-3";

  const content = (
    <>
      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center mr-3">
        {icon}
      </span>
      <span className={cn("flex ", textClassName)}>{title}</span>
      {notifications !== undefined && (
        <span className="ml-auto text-xs text-white font-medium rounded-full px-2 py-0.5">
          {notifications}
        </span>
      )}
      {chevron && <span className="ml-auto">{chevron}</span>}
    </>
  );

  const commonProps = {
    className: cn(
      baseClasses,
      hoverClasses,
      selectedClasses,
      layoutClasses,
      paddingClasses,
      "py-2"
    ),
    onClick,
  };

  return href ? (
    <li>
      <Link href={href} {...commonProps}>
        {content}
      </Link>
    </li>
  ) : (
    <li>
      <button
        type="button"
        {...commonProps}
        className={cn(commonProps.className, "w-full")}
      >
        {content}
      </button>
    </li>
  );
};

export default SidebarItem;
