import { d as createLucideIcon, w as todayISO, j as jsxRuntimeExports, k as formatDate, f as formatDateStr, b as useNavigate, e as cn } from "./index-BpChTRr_.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { d as useUserProfile, b as useNoticesByRole, P as PageHeader, B as Bell, C as CalendarCheck } from "./useNotices-BpxGyKHj.js";
import { S as StatCard } from "./StatCard-nhjkjCpa.js";
import { B as Button } from "./button-eIPhSb42.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { a as useAttendanceByDate } from "./useAttendance-DeQpX6Xo.js";
import { u as useClasses } from "./useClasses-i0ffol1S.js";
import { u as useExams } from "./useExams-Ca8FVlAJ.js";
import { f as useMyTeacherProfile } from "./useTeachers-Bs3apsIT.js";
import { T as TeacherLayout, P as PenLine } from "./TeacherLayout-7btIOtVz.js";
import { U as Users } from "./index-CYntVpfN.js";
import { B as BookOpen } from "./book-open-C-LZNoAG.js";
import { C as ChevronRight } from "./chevron-right-BAD9r6Ha.js";
import "./graduation-cap-A3BzamBV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode);
function UpcomingExamsTable({ exams }) {
  const today = /* @__PURE__ */ new Date();
  const upcoming = exams.filter((e) => {
    const examDate = new Date(e.examDate);
    const diff = (examDate.getTime() - today.getTime()) / 864e5;
    return diff >= 0 && diff <= 7;
  }).sort((a, b) => a.examDate.localeCompare(b.examDate)).slice(0, 5);
  if (upcoming.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-8 h-8" }),
        title: "No upcoming exams",
        description: "No exams scheduled for the next 7 days"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: upcoming.map((exam) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 py-3 px-1",
      "data-ocid": "upcoming-exam-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: exam.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: exam.subject })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: formatDateStr(exam.examDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            Number(exam.totalMarks),
            " marks"
          ] })
        ] })
      ]
    },
    exam.id.toString()
  )) });
}
function RecentAttendanceRows({
  classId,
  date
}) {
  const { data: attendance = [], isLoading } = useAttendanceByDate(
    classId,
    null,
    date
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }, i)) });
  }
  const presentCount = attendance.filter((a) => a.status === "present").length;
  const total = attendance.length;
  if (total === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 py-3 px-1 border-b border-border last:border-0",
      "data-ocid": "recent-attendance-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: date }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Today's attendance" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-accent", children: [
            presentCount,
            "/",
            total
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Present" })
        ] })
      ]
    }
  );
}
function QuickActionCard({
  icon,
  label,
  description,
  href,
  variant
}) {
  const navigate = useNavigate();
  const styles = {
    primary: "border-primary/20 bg-primary/5 hover:bg-primary/10",
    success: "border-accent/20 bg-accent/5 hover:bg-accent/10",
    warning: "border-yellow-500/20 bg-yellow-50/50 hover:bg-yellow-50"
  };
  const iconStyles = {
    primary: "bg-primary/10 text-primary",
    success: "bg-accent/10 text-accent",
    warning: "bg-yellow-100 text-yellow-700"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `quick-action-${label.toLowerCase().replace(/ /g, "-")}`,
      onClick: () => navigate({ to: href }),
      className: cn(
        "flex items-center gap-4 p-4 rounded-xl border text-left transition-smooth w-full",
        styles[variant]
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
              iconStyles[variant]
            ),
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0" })
      ]
    }
  );
}
function TeacherDashboardPage() {
  const { data: profile } = useUserProfile();
  const { data: teacher, isLoading: teacherLoading } = useMyTeacherProfile();
  const { data: notices = [] } = useNoticesByRole();
  const { data: exams = [], isLoading: examsLoading } = useExams();
  const { data: classes = [] } = useClasses();
  const today = todayISO();
  const assignedClassIds = (teacher == null ? void 0 : teacher.assignedClasses) ?? [];
  const firstClassId = assignedClassIds.length > 0 ? assignedClassIds[0] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(TeacherLayout, { pageTitle: "Dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: `Welcome, ${(profile == null ? void 0 : profile.name) ?? "Teacher"}!`,
        subtitle: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric"
        }),
        breadcrumb: ["Teacher", "Dashboard"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-grid mb-6", children: teacherLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Employee ID",
          value: (teacher == null ? void 0 : teacher.employeeId) ?? "—",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5" }),
          variant: "primary",
          subtitle: (teacher == null ? void 0 : teacher.qualification) ?? "Teacher"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Subjects",
          value: (teacher == null ? void 0 : teacher.subjects.length) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }),
          variant: "default",
          subtitle: (teacher == null ? void 0 : teacher.subjects.slice(0, 2).join(", ")) || "None assigned"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Assigned Classes",
          value: (teacher == null ? void 0 : teacher.assignedClasses.length) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5" }),
          variant: "success",
          subtitle: "Active classes"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Active Notices",
          value: notices.length,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5" }),
          variant: "warning",
          subtitle: "Announcements"
        }
      )
    ] }) }),
    teacher && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-5 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-7 h-7 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground font-display", children: (profile == null ? void 0 : profile.name) ?? "Teacher" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          "Emp ID: ",
          teacher.employeeId,
          " · ",
          teacher.qualification
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-1.5", children: teacher.subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20",
            children: s
          },
          s
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-1.5", children: teacher.assignedClasses.map((cId) => {
          const cls = classes.find((c) => c.id === cId);
          return cls ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-secondary/20 text-foreground border border-border",
              children: cls.name
            },
            cId.toString()
          ) : null;
        }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 bg-card border border-border rounded-xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Upcoming Exams (Next 7 Days)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md", children: [
            exams.filter((e) => {
              const diff = (new Date(e.examDate).getTime() - Date.now()) / 864e5;
              return diff >= 0 && diff <= 7;
            }).length,
            " ",
            "exams"
          ] })
        ] }),
        examsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingExamsTable, { exams })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-3", children: "Quick Actions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickActionCard,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
                label: "Mark Attendance",
                description: "Record today's attendance",
                href: "/teacher/attendance",
                variant: "primary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickActionCard,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-5 h-5" }),
                label: "Enter Marks",
                description: "Update exam results",
                href: "/teacher/marks",
                variant: "success"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickActionCard,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5" }),
                label: "View Notices",
                description: "Check announcements",
                href: "/teacher/notices",
                variant: "warning"
              }
            )
          ] })
        ] }),
        firstClassId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-3", children: "Today's Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RecentAttendanceRows, { classId: firstClassId, date: today })
        ] })
      ] })
    ] }),
    notices.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 bg-muted/30 border border-border rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Recent Notices" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => {
            },
            className: "text-xs text-muted-foreground",
            children: "View all"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: notices.slice(0, 4).map((notice) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 p-3 bg-card rounded-lg border border-border",
          "data-ocid": "notice-row",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-3.5 h-3.5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: notice.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-1", children: notice.content }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: formatDate(notice.publishDate) })
            ] })
          ]
        },
        notice.id.toString()
      )) })
    ] })
  ] });
}
export {
  TeacherDashboardPage as default
};
