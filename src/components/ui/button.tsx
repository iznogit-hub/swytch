import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        /* 🧊 Tinted Light Blue Ice Button (Default) */
        default:
          "bg-gradient-to-br from-sky-400/25 to-sky-600/15 hover:from-sky-400/40 hover:to-sky-600/25 text-sky-100 hover:text-white border border-sky-300/40 hover:border-sky-300/70 shadow-[0_4px_20px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_6px_28px_rgba(56,189,248,0.45),inset_0_1px_0_#ffffff] backdrop-blur-xl dark:text-sky-100 text-sky-800 dark:bg-gradient-to-br dark:from-sky-400/25 dark:to-sky-600/15 light:bg-sky-100/80 light:border-sky-300",
        /* 🔥 Volcanic Magma Flame Button */
        amber:
          "bg-gradient-to-br from-orange-500/35 to-orange-600/20 hover:from-orange-500/55 hover:to-orange-600/35 text-amber-200 hover:text-white border border-orange-400/50 hover:border-orange-400/80 shadow-[0_4px_20px_rgba(255,102,0,0.3),inset_0_1px_0_rgba(255,200,100,0.35)] hover:shadow-[0_6px_30px_rgba(255,102,0,0.5),inset_0_1px_0_#ffffff] backdrop-blur-xl",
        pink:
          "bg-gradient-to-br from-orange-500/35 to-orange-600/20 hover:from-orange-500/55 hover:to-orange-600/35 text-amber-200 hover:text-white border border-orange-400/50 hover:border-orange-400/80 shadow-[0_4px_20px_rgba(255,102,0,0.3),inset_0_1px_0_rgba(255,200,100,0.35)] hover:shadow-[0_6px_30px_rgba(255,102,0,0.5),inset_0_1px_0_#ffffff] backdrop-blur-xl",
        /* Apple Frosted Glass Outline */
        outline:
          "border border-white/15 dark:border-white/15 border-slate-300 bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/10 text-foreground shadow-sm backdrop-blur-xl hover:border-sky-400/40",
        /* Apple Frosted Ghost */
        ghost:
          "hover:bg-sky-400/10 text-foreground/80 hover:text-sky-400 backdrop-blur-sm",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-14 px-10 text-base font-bold",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export function Button({ className, variant, size, asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}