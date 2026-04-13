import { j as jsxRuntimeExports, e as cn } from "./index-BpChTRr_.js";
const variantStyles = {
  default: "border-border",
  primary: "border-primary/20 bg-primary/5",
  success: "border-accent/20 bg-accent/5",
  warning: "border-yellow-500/20 bg-yellow-50/30",
  danger: "border-destructive/20 bg-destructive/5"
};
const iconVariant = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  success: "bg-accent/10 text-accent",
  warning: "bg-yellow-100 text-yellow-700",
  danger: "bg-destructive/10 text-destructive"
};
function StatCard({
  title,
  value,
  icon,
  subtitle,
  change,
  variant = "default",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "stat-card",
      className: cn(
        "bg-card rounded-xl border p-5 shadow-sm flex flex-col gap-3",
        variantStyles[variant],
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("p-2 rounded-lg", iconVariant[variant]), children: icon })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-foreground font-display", children: value }),
          change !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: cn(
                "text-xs font-medium mb-0.5 px-1.5 py-0.5 rounded",
                change.value >= 0 ? "text-accent bg-accent/10" : "text-destructive bg-destructive/10"
              ),
              children: [
                change.value >= 0 ? "+" : "",
                change.value,
                "%",
                change.label ? ` ${change.label}` : ""
              ]
            }
          )
        ] }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: subtitle })
      ]
    }
  );
}
export {
  StatCard as S
};
