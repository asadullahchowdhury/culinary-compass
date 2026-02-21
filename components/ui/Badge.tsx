import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "easy" | "medium" | "hard" | "tag";

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  easy:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300",
  medium:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300",
  hard:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300",
  tag:
    "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
