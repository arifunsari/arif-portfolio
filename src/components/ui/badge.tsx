import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "accent";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variant === "default" && "bg-surface text-secondary border border-border",
        variant === "primary" && "bg-primary/10 text-primary border border-primary/20",
        variant === "accent" && "bg-accent/10 text-accent border border-accent/20",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
