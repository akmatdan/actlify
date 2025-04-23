import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  triggers: string[];
  children: React.ReactNode;
  defaultValue: string;
  className?: string;
};

const TabMenu = ({ children, defaultValue, triggers, className }: Props) => {
  return (
    <Tabs defaultValue={defaultValue} className={cn("w-full", className)}>
      <TabsList className="flex justify-start bg-transparent">
        {triggers.map((trigger) => (
          <TabsTrigger
            key={trigger}
            value={trigger}
            className="capitalize text-base data-[state=active]:bg-[#1D1D1D]"
          >
            {trigger}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
};

export default TabMenu;
