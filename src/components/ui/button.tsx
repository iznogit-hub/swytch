import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-bold uppercase tracking-widest transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#00f0ff] disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#00f0ff] text-black hover:bg-white hover:shadow-[0_0_20px_rgba(0,240,255,0.8)] border border-[#00f0ff]",
        amber: "bg-[#ff8800] text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,136,0,0.8)] border border-[#ff8800]",
        pink: "bg-[#ff8800] text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,136,0,0.8)] border border-[#ff8800]",
        outline: "border border-[#00f0ff]/40 bg-black/60 text-[#00f0ff] hover:border-[#00f0ff] hover:bg-[#00f0ff]/15 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] backdrop-blur-sm",
        ghost: "hover:bg-[#00f0ff]/10 text-cyan-200/80 hover:text-[#00f0ff]",
      },
      size: {
        default: "h-12 px-8",
        sm: "h-9 px-4 text-xs",
        lg: "h-16 px-12 text-lg",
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