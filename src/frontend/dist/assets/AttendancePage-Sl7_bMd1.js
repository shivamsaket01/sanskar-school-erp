import { r as reactExports, A as AttendanceStatus, j as jsxRuntimeExports, e as cn } from "./index-BpChTRr_.js";
import { P as PageHeader, C as CalendarCheck } from "./useNotices-BpxGyKHj.js";
import { S as StatCard } from "./StatCard-nhjkjCpa.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { u as useMyAttendance } from "./useAttendance-DeQpX6Xo.js";
import { S as StudentLayout } from "./StudentLayout-BYpUkVb4.js";
import { C as ChevronLeft } from "./chevron-left-BqlghVAa.js";
import { C as ChevronRight } from "./chevron-right-BAD9r6Ha.js";
import "./graduation-cap-A3BzamBV.js";
import "./dollar-sign-Bt2s_zzZ.js";
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const CALENDAR_SKELETON_KEYS = [
  "cs01",
  "cs02",
  "cs03",
  "cs04",
  "cs05",
  "cs06",
  "cs07",
  "cs08",
  "cs09",
  "cs10",
  "cs11",
  "cs12",
  "cs13",
  "cs14",
  "cs15",
  "cs16",
  "cs17",
  "cs18",
  "cs19",
  "cs20",
  "cs21",
  "cs22",
  "cs23",
  "cs24",
  "cs25",
  "cs26",
  "cs27",
  "cs28",
  "cs29",
  "cs30",
  "cs31",
  "cs32",
  "cs33",
  "cs34",
  "cs35"
];
const EMPTY_OFFSET_KEYS = ["eo0", "eo1", "eo2", "eo3", "eo4", "eo5", "eo6"];
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}
function formatMonthKey(year, month) {
  const mm = String(month + 1).padStart(2, "0");
  return `${year}-${mm}`;
}
function StudentAttendancePage() {
  const today = /* @__PURE__ */ new Date();
  const [year, setYear] = reactExports.useState(today.getFullYear());
  const [month, setMonth] = reactExports.useState(today.getMonth());
  const { data: allAttendance = [], isLoading } = useMyAttendance();
  const monthKey = formatMonthKey(year, month);
  const monthAttendance = allAttendance.filter(
    (a) => a.date.startsWith(monthKey)
  );
  const totalDays = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const presentDays = monthAttendance.filter(
    (a) => a.status === AttendanceStatus.present
  ).length;
  const absentDays = monthAttendance.filter(
    (a) => a.status === AttendanceStatus.absent
  ).length;
  const lateDays = monthAttendance.filter(
    (a) => a.status === AttendanceStatus.late
  ).length;
  const recordedDays = monthAttendance.length;
  const attendancePct = recordedDays > 0 ? (presentDays / recordedDays * 100).toFixed(1) : "0.0";
  const statusMap = {};
  for (const a of monthAttendance) {
    const day = new Date(a.date).getDate();
    statusMap[day] = a.status;
  }
  function prevMonth() {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else setMonth((m) => m - 1);
  }
  function nextMonth() {
    const now = /* @__PURE__ */ new Date();
    if (year > now.getFullYear() || year === now.getFullYear() && month >= now.getMonth())
      return;
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else setMonth((m) => m + 1);
  }
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
  const isAtFuture = year > today.getFullYear() || year === today.getFullYear() && month >= today.getMonth();
  function dayCellStyle(status, day) {
    const isFuture = new Date(year, month, day) > today;
    if (isFuture) return "bg-muted/20 text-muted-foreground/40";
    if (!status) return "bg-muted/30 text-muted-foreground";
    if (status === AttendanceStatus.present)
      return "bg-accent/15 text-accent font-semibold";
    if (status === AttendanceStatus.absent)
      return "bg-destructive/15 text-destructive font-semibold";
    if (status === AttendanceStatus.late)
      return "bg-yellow-100 text-yellow-800 font-semibold";
    return "bg-muted/30 text-muted-foreground";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { pageTitle: "My Attendance", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "My Attendance",
        subtitle: "Track your daily attendance record",
        breadcrumb: ["Student", "Attendance"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: prevMonth,
          className: "p-2 rounded-lg border border-border hover:bg-muted transition-colors",
          "aria-label": "Previous month",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-semibold text-foreground font-display", children: [
        MONTH_NAMES[month],
        " ",
        year
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: nextMonth,
          disabled: isAtFuture,
          className: "p-2 rounded-lg border border-border hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
          "aria-label": "Next month",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Days in Month",
          value: totalDays,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
          variant: "default"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Days Present",
          value: presentDays,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
          variant: "success"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Days Absent",
          value: absentDays,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
          variant: "danger"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Attendance %",
          value: `${attendancePct}%`,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
          variant: Number(attendancePct) >= 75 ? "primary" : "warning"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4 text-xs flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-accent/30 inline-block" }),
        "Present"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-destructive/30 inline-block" }),
        "Absent"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-yellow-200 inline-block" }),
        "Late"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-muted inline-block" }),
        "No Record"
      ] }),
      lateDays > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-muted-foreground", children: [
        "Late: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: lateDays }),
        " day",
        lateDays !== 1 ? "s" : ""
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 sm:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1 mb-2", children: DAY_LABELS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center text-xs font-semibold text-muted-foreground py-1",
          children: d
        },
        d
      )) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1", children: CALENDAR_SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-md" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-1", children: [
        EMPTY_OFFSET_KEYS.slice(0, firstDay).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, k)),
        Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
          const status = statusMap[day];
          const isToday = isCurrentMonth && day === today.getDate();
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": `attendance-day-${day}`,
              className: cn(
                "relative flex flex-col items-center justify-center rounded-md h-10 text-sm transition-colors",
                dayCellStyle(status, day),
                isToday && "ring-2 ring-primary ring-offset-1"
              ),
              title: status ? `${status}` : "No record",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: day })
            },
            `day-${day}`
          );
        })
      ] })
    ] }),
    !isLoading && monthAttendance.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 bg-card border border-border rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-sm text-foreground", children: [
        "Attendance Log — ",
        MONTH_NAMES[month],
        " ",
        year
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Day" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-4 text-center text-xs font-semibold text-muted-foreground", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: monthAttendance.sort((a, b) => a.date.localeCompare(b.date)).map((a) => {
          const d = new Date(a.date);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `attendance-row-${a.id}`,
              className: "border-b border-border last:border-0 hover:bg-muted/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 font-medium text-foreground", children: d.toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric"
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-muted-foreground text-xs", children: d.toLocaleDateString("en-IN", { weekday: "long" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    variant: a.status === AttendanceStatus.present ? "present" : a.status === AttendanceStatus.absent ? "absent" : "late",
                    label: String(a.status)
                  }
                ) })
              ]
            },
            a.id.toString()
          );
        }) })
      ] }) })
    ] })
  ] });
}
export {
  StudentAttendancePage as default
};
