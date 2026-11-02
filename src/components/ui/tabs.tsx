"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "bg-white/70 dark:bg-[#120c0a]/80 border border-black/8 dark:border-white/12 backdrop-blur-2xl rounded-full p-1 h-11 inline-flex items-center text-muted-foreground shadow-sm",
        className
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all",
        "data-[state=active]:bg-gradient-to-br data-[state=active]:from-[#f8db9a] data-[state=active]:to-[#f59e0b] dark:data-[state=active]:from-[#ff6a00] dark:data-[state=active]:to-[#cc2f0e] data-[state=active]:text-amber-950 dark:data-[state=active]:text-white data-[state=active]:border data-[state=active]:border-amber-400/60 dark:data-[state=active]:border-[#ffea79]/60 data-[state=active]:shadow-[0_4px_16px_rgba(217,119,6,0.35)] dark:data-[state=active]:shadow-[0_4px_16px_rgba(255,106,0,0.45)] hover:text-foreground cursor-pointer",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
