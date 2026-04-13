import { cn } from "../../lib/utils";
import type { AttendanceStatus, PaymentStatus } from "../../types";

type BadgeVariant =
  | "default"
  | "active"
  | "inactive"
  | "paid"
  | "pending"
  | "partial"
  | "present"
  | "absent"
  | "late"
  | "admin"
  | "teacher"
  | "student"
  | "info"
  | "success"
  | "warning"
  | "danger";

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  className?: string;
}

const styles: Record<BadgeVariant, string> = {
  default: "bg-muted text-muted-foreground",
  active: "bg-accent/15 text-accent border border-accent/30",
  inactive: "bg-muted text-muted-foreground border border-border",
  paid: "bg-accent/15 text-accent border border-accent/30",
  pending: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  partial: "bg-blue-100 text-blue-800 border border-blue-300",
  present: "bg-accent/15 text-accent border border-accent/30",
  absent: "bg-destructive/15 text-destructive border border-destructive/30",
  late: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  admin: "bg-primary/15 text-primary border border-primary/30",
  teacher: "bg-secondary/50 text-secondary-foreground border border-secondary",
  student: "bg-muted text-muted-foreground border border-border",
  info: "bg-primary/10 text-primary border border-primary/20",
  success: "bg-accent/15 text-accent border border-accent/30",
  warning: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  danger: "bg-destructive/15 text-destructive border border-destructive/30",
};

const defaultLabels: Record<BadgeVariant, string> = {
  default: "Default",
  active: "Active",
  inactive: "Inactive",
  paid: "Paid",
  pending: "Pending",
  partial: "Partial",
  present: "Present",
  absent: "Absent",
  late: "Late",
  admin: "Admin",
  teacher: "Teacher",
  student: "Student",
  info: "Info",
  success: "Success",
  warning: "Warning",
  danger: "Danger",
};

export function StatusBadge({ variant, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold",
        styles[variant],
        className,
      )}
    >
      {label ?? defaultLabels[variant]}
    </span>
  );
}

export function attendanceBadge(status: AttendanceStatus) {
  const map: Record<string, BadgeVariant> = {
    present: "present",
    absent: "absent",
    late: "late",
  };
  return <StatusBadge variant={map[status] ?? "default"} label={status} />;
}

export function paymentBadge(status: PaymentStatus) {
  const map: Record<string, BadgeVariant> = {
    paid: "paid",
    pending: "pending",
    partial: "partial",
  };
  return <StatusBadge variant={map[status] ?? "default"} label={status} />;
}

export function roleBadge(role: string) {
  const map: Record<string, BadgeVariant> = {
    admin: "admin",
    teacher: "teacher",
    student: "student",
  };
  return <StatusBadge variant={map[role] ?? "default"} label={role} />;
}
