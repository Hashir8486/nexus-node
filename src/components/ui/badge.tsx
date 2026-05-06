import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "destructive" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
        {
          "bg-indigo-500 text-white": variant === "default",
          "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100": variant === "secondary",
          "bg-red-500 text-white": variant === "destructive",
          "border border-zinc-200 dark:border-zinc-700": variant === "outline",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
