import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className, hover = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[18px] border border-border bg-card p-6",
        hover && "transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
