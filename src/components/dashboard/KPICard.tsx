import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "default" | "success" | "danger" | "warning";
}

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  variant = "default",
}: KPICardProps) {
  return (
    <div
      className={cn(
        "terminal-card p-4 flex flex-col gap-2",
        variant === "success" && "glow-green",
        variant === "danger" && "glow-red"
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
          {title}
        </span>
        <Icon
          className={cn(
            "h-4 w-4",
            variant === "success" && "text-success",
            variant === "danger" && "text-danger",
            variant === "warning" && "text-warning",
            variant === "default" && "text-accent"
          )}
        />
      </div>
      <span
        className={cn(
          "text-2xl font-mono font-bold tracking-tight",
          variant === "success" && "text-success",
          variant === "danger" && "text-danger",
          variant === "warning" && "text-warning",
          variant === "default" && "text-foreground"
        )}
      >
        {value}
      </span>
      <div className="flex items-center justify-between">
        {subtitle && (
          <span className="text-[11px] text-muted-foreground">{subtitle}</span>
        )}
        {trend && trendValue && (
          <span
            className={cn(
              "text-[11px] font-mono",
              trend === "up" && "text-success",
              trend === "down" && "text-danger",
              trend === "neutral" && "text-muted-foreground"
            )}
          >
            {trend === "up" ? "▲" : trend === "down" ? "▼" : "●"} {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}
