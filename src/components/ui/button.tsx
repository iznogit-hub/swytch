import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        /* 🧊 Tinted Glacial Ice Button (Default) */
        default:
          "bg-gradient-to-br from-sky-400/25 to-sky-600/15 hover:from-sky-400/40 hover:to-sky-600/25 text-sky-800 dark:text-sky-100 hover:text-sky-950 dark:hover:text-white border border-sky-400/40 hover:border-sky-400/70 shadow-[0_4px_20px_rgba(56,189,248,0.22),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_4px_20px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-xl",
        /* 🔥 Volcanic Magma Flame (Hell Dark) / Radiant Sunburst (Heaven Light) */
        amber:
          "bg-gradient-to-br from-[#f8db9a]/95 to-[#c99d61]/75 dark:from-[#ff6a00]/40 dark:to-[#cc2f0e]/25 text-[#78350f] dark:text-[#ffea79] hover:text-white dark:hover:text-white border border-amber-600/40 dark:border-[#ff9b21]/60 hover:border-amber-600 dark:hover:border-[#ff9b21] shadow-[0_4px_16px_rgba(248,219,154,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_4px_20px_rgba(255,106,0,0.35),inset_0_1px_0_rgba(255,248,133,0.35)] hover:shadow-[0_6px_24px_rgba(217,119,6,0.45)] dark:hover:shadow-[0_6px_30px_rgba(255,106,0,0.6)] backdrop-blur-xl",
        magma:
          "bg-gradient-to-br from-[#f59e0b] to-[#d97706] dark:from-[#ff6a00] dark:to-[#cc2f0e] text-white font-bold border border-amber-400/50 dark:border-[#ffea79]/60 shadow-[0_6px_20px_rgba(217,119,6,0.35),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_6px_28px_rgba(255,106,0,0.55),inset_0_1px_0_rgba(255,248,133,0.5)] hover:brightness-110 backdrop-blur-xl",
        pink:
          "bg-gradient-to-br from-[#f8db9a]/95 to-[#c99d61]/75 dark:from-[#ff6a00]/40 dark:to-[#cc2f0e]/25 text-[#78350f] dark:text-[#ffea79] hover:text-white dark:hover:text-white border border-amber-600/40 dark:border-[#ff9b21]/60 shadow-[0_4px_16px_rgba(248,219,154,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_4px_20px_rgba(255,106,0,0.35),inset_0_1px_0_rgba(255,248,133,0.35)] backdrop-blur-xl",
        /* Apple Frosted Glass Outline */
        outline:
          "border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-white/90 dark:hover:bg-white/10 text-foreground shadow-sm backdrop-blur-xl hover:border-amber-500/50 dark:hover:border-[#ff9b21]/50",
        /* Apple Frosted Ghost */
        ghost:
          "hover:bg-black/5 dark:hover:bg-white/5 text-foreground/80 hover:text-foreground backdrop-blur-sm",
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
