import { d as createLucideIcon, r as reactExports, w as todayISO, j as jsxRuntimeExports, m as formatPercent } from "./index-BpChTRr_.js";
import { D as DataTable } from "./DataTable-DjuegXML.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { P as PageHeader, C as CalendarCheck } from "./useNotices-BpxGyKHj.js";
import { S as StatCard } from "./StatCard-nhjkjCpa.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { a as useAttendanceByDate } from "./useAttendance-DeQpX6Xo.js";
import { u as useClasses, b as useSections } from "./useClasses-i0ffol1S.js";
import { A as AdminLayout } from "./AdminLayout-69T7nZCs.js";
import { U as Users } from "./index-CYntVpfN.js";
import { C as Clock } from "./clock-Yh1DrnOD.js";
import "./search-BUntNAC5.js";
import "./chevron-left-BqlghVAa.js";
import "./chevron-right-BAD9r6Ha.js";
import "./graduation-cap-A3BzamBV.js";
import "./book-open-C-LZNoAG.js";
import "./dollar-sign-Bt2s_zzZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
function SummaryCardsSkeleton() {
  const keys = ["total", "present", "absent", "pct"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-grid", children: keys.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl border border-border p-5 flex flex-col gap-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-lg" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
      ]
    },
    k
  )) });
}
function computeSummary(records) {
  const total = records.length;
  const present = records.filter((r) => r.status === "present").length;
  const absent = records.filter((r) => r.status === "absent").length;
  const late = records.filter((r) => r.status === "late").length;
  const percentage = total > 0 ? (present + late) / total * 100 : 0;
  return { total, present, absent, late, percentage };
}
function AttendancePage() {
  const [date, setDate] = reactExports.useState(todayISO());
  const [classId, setClassId] = reactExports.useState(null);
  const [sectionId, setSectionId] = reactExports.useState(null);
  const { data: classes = [] } = useClasses();
  const { data: sections = [] } = useSections(classId ?? void 0);
  const {
    data: attendance = [],
    isLoading,
    isFetching
  } = useAttendanceByDate(classId, sectionId, date);
  const summary = computeSummary(attendance);
  const isFiltered = !!classId && !!sectionId && !!date;
  const showLoading = (isLoading || isFetching) && isFiltered;
  const columns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground", children: [
        "#",
        String(v)
      ] })
    },
    { key: "date", header: "Date" },
    {
      key: "status",
      header: "Status",
      render: (v) => {
        const s = v;
        const map = {
          present: "present",
          absent: "absent",
          late: "late"
        };
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: map[s] ?? "default",
            label: String(s).charAt(0).toUpperCase() + String(s).slice(1)
          }
        );
      }
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Attendance", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Attendance",
        subtitle: "View and analyze daily attendance records",
        breadcrumb: ["Admin", "Attendance"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap items-end gap-3 mb-6 p-4 bg-card border border-border rounded-xl",
        "data-ocid": "attendance-filters",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "att-date",
                className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
                children: "Date"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "att-date",
                type: "date",
                value: date,
                max: todayISO(),
                onChange: (e) => setDate(e.target.value),
                "data-ocid": "attendance-date-picker",
                className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 min-w-[160px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "att-class",
                className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
                children: "Class"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                id: "att-class",
                value: (classId == null ? void 0 : classId.toString()) ?? "",
                onChange: (e) => {
                  setClassId(e.target.value ? BigInt(e.target.value) : null);
                  setSectionId(null);
                },
                "data-ocid": "attendance-class-select",
                className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Class" }),
                  classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
                ]
              }
            )
          ] }),
          classId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 min-w-[160px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "att-section",
                className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
                children: "Section"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                id: "att-section",
                value: (sectionId == null ? void 0 : sectionId.toString()) ?? "",
                onChange: (e) => setSectionId(e.target.value ? BigInt(e.target.value) : null),
                "data-ocid": "attendance-section-select",
                className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Section" }),
                  sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id.toString(), children: s.name }, s.id.toString()))
                ]
              }
            )
          ] })
        ]
      }
    ),
    showLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCardsSkeleton, {}) : isFiltered ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-grid mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Total Students",
          value: summary.total,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5" }),
          variant: "primary",
          subtitle: "Enrolled in selected class/section"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Present",
          value: summary.present,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
          variant: "success",
          subtitle: `${summary.total > 0 ? formatPercent(summary.present / summary.total * 100) : "0%"} of total`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Absent",
          value: summary.absent,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-5 h-5" }),
          variant: "danger",
          subtitle: `${summary.total > 0 ? formatPercent(summary.absent / summary.total * 100) : "0%"} of total`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Attendance %",
          value: `${summary.percentage.toFixed(1)}%`,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-5 h-5" }),
          variant: summary.percentage >= 75 ? "success" : "warning",
          subtitle: `${summary.late} late arrival${summary.late !== 1 ? "s" : ""}`
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-grid mb-6", children: [
      { key: "total", label: "Total Students" },
      { key: "present", label: "Present" },
      { key: "absent", label: "Absent" },
      { key: "pct", label: "Attendance %" }
    ].map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border p-5 flex flex-col gap-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-muted-foreground/40 font-display", children: "—" })
        ]
      },
      key
    )) }),
    !isFiltered ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8" }),
        title: "Select filters to view attendance",
        description: "Choose a date, class, and section to view attendance records for that day."
      }
    ) : showLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-muted/40 px-4 py-3 flex gap-8", children: ["Student ID", "Date", "Status"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }, h)) }),
      ["r1", "r2", "r3", "r4", "r5", "r6"].map((rk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-4 py-3 border-b border-border last:border-0 flex gap-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-md" })
          ]
        },
        rk
      ))
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        columns,
        data: attendance,
        loading: false,
        rowKey: (row) => row.id.toString(),
        emptyMessage: "No attendance records found for the selected date, class, and section."
      }
    )
  ] });
}
export {
  AttendancePage as default
};
