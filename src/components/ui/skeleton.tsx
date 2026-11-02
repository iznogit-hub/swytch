import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-2xl bg-slate-200/60 dark:bg-white/5 border border-black/5 dark:border-white/5", className)}
      {...props}
    />
  );
}

export { Skeleton };
