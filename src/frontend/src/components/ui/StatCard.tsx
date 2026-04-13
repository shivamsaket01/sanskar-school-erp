import type React from "react";
import { cn } from "../../lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  subtitle?: string;
  change?: { value: number; label?: string };
  variant?: "default" | "primary" | "success" | "warning" | "danger";
  className?: string;
}

const variantStyles = {
  default: "border-border",
  primary: "border-primary/20 bg-primary/5",
  success: "border-accent/20 bg-accent/5",
  warning: "border-yellow-500/20 bg-yellow-50/30",
  danger: "border-destructive/20 bg-destructive/5",
};

const iconVariant = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  success: "bg-accent/10 text-accent",
  warning: "bg-yellow-100 text-yellow-700",
  danger: "bg-destructive/10 text-destructive",
};

export function StatCard({
  title,
  value,
  icon,
  subtitle,
  change,
  variant = "default",
  className,
}: StatCardProps) {
  return (
    <div
      data-ocid="stat-card"
      className={cn(
        "bg-card rounded-xl border p-5 shadow-sm flex flex-col gap-3",
        variantStyles[variant],
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {title}
        </span>
        <span className={cn("p-2 rounded-lg", iconVariant[variant])}>
          {icon}
        </span>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold text-foreground font-display">
          {value}
        </span>
        {change !== undefined && (
          <span
            className={cn(
              "text-xs font-medium mb-0.5 px-1.5 py-0.5 rounded",
              change.value >= 0
                ? "text-accent bg-accent/10"
                : "text-destructive bg-destructive/10",
            )}
          >
            {change.value >= 0 ? "+" : ""}
            {change.value}%{change.label ? ` ${change.label}` : ""}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
