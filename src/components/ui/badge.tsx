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
        /* 🔥 Volcanic Magma Flame (Dark) / Radiant Dawn (Light) Chip */
        secondary:
          "bg-amber-500/15 dark:bg-[#ff6a00]/20 border-amber-600/35 dark:border-[#ff9b21]/45 text-amber-900 dark:text-[#ffea79] shadow-[0_2px_12px_rgba(255,106,0,0.25)]",
        destructive:
          "bg-red-500/15 border-red-500/35 text-red-700 dark:text-red-300 shadow-[0_2px_12px_rgba(239,68,68,0.2)]",
        /* Apple Frosted Glass Outline */
        outline:
          "border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5 text-foreground shadow-sm",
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
