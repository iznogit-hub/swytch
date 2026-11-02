import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-mono tracking-wider w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 [&>svg]:pointer-events-none backdrop-blur-md transition-all",
  {
    variants: {
      variant: {
        /* 🧊 Tinted Light Blue Ice Chip */
        default:
          "bg-sky-400/15 border-sky-400/40 text-sky-800 dark:text-sky-300 shadow-[0_2px_12px_rgba(56,189,248,0.2)]",
        /* 🔥 Exact Volcanic Magma Flame Chip (Sampled from image lava river) */
        secondary:
          "bg-[#ff9b21]/15 border-[#ff9b21]/40 text-amber-800 dark:text-[#ff9b21] shadow-[0_2px_12px_rgba(255,155,33,0.25)]",
        destructive:
          "bg-red-500/20 border-red-500/40 text-red-300 shadow-[0_2px_12px_rgba(239,68,68,0.2)]",
        /* Apple Frosted Glass Outline */
        outline:
          "border-white/20 dark:border-white/15 border-slate-300 bg-white/10 dark:bg-white/5 text-foreground shadow-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
