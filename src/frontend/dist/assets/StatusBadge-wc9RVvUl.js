import { j as jsxRuntimeExports, e as cn } from "./index-BpChTRr_.js";
const styles = {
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
  danger: "bg-destructive/15 text-destructive border border-destructive/30"
};
const defaultLabels = {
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
  danger: "Danger"
};
function StatusBadge({ variant, label, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold",
        styles[variant],
        className
      ),
      children: label ?? defaultLabels[variant]
    }
  );
}
export {
  StatusBadge as S
};
