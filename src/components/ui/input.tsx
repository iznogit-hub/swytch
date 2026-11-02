import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-2xl border border-black/10 dark:border-white/12 bg-white/75 dark:bg-[#140c09]/75 backdrop-blur-xl px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground shadow-sm transition-all outline-none",
        "focus-visible:border-amber-500/60 dark:focus-visible:border-[#ff9b21]/70 focus-visible:ring-2 focus-visible:ring-amber-500/20 dark:focus-visible:ring-[#ff9b21]/25",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };
