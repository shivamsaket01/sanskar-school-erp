import { A as AttendanceStatus, P as PaymentStatus, j as jsxRuntimeExports, m as formatPercent, n as Link, f as formatDateStr, k as formatDate, e as cn } from "./index-BpChTRr_.js";
import { d as useUserProfile, b as useNoticesByRole, e as useUnreadCount, P as PageHeader, C as CalendarCheck, B as Bell } from "./useNotices-BpxGyKHj.js";
import { S as StatCard } from "./StatCard-nhjkjCpa.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { u as useMyAttendance } from "./useAttendance-DeQpX6Xo.js";
import { e as useMyResults, u as useExams } from "./useExams-Ca8FVlAJ.js";
import { u as useMyFeeStatus } from "./useFees-B9NLdzV3.js";
import { a as useMyStudentProfile } from "./useStudents-DZ8l8kcs.js";
import { S as StudentLayout, T as Trophy } from "./StudentLayout-BYpUkVb4.js";
import { G as GraduationCap } from "./graduation-cap-A3BzamBV.js";
import { D as DollarSign } from "./dollar-sign-Bt2s_zzZ.js";
import { B as BookOpen } from "./book-open-C-LZNoAG.js";
import { C as Clock } from "./clock-Yh1DrnOD.js";
import { C as CircleCheck } from "./circle-check-D_aOodbp.js";
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e"];
function TableSkeleton({ rows = 3 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: SKELETON_KEYS.slice(0, rows).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }, k)) });
}
function gradeColor(grade) {
  if (!grade) return "";
  const g = grade.toUpperCase();
  if (g === "A+" || g === "A") return "text-accent";
  if (g === "B" || g === "B+") return "text-primary";
  if (g === "C" || g === "C+") return "text-yellow-600";
  return "text-destructive";
}
function StudentDashboardPage() {
  const { data: profile } = useUserProfile();
  const { data: studentProfile, isLoading: profileLoading } = useMyStudentProfile();
  const { data: attendance = [], isLoading: attendanceLoading } = useMyAttendance();
  const { data: results = [], isLoading: resultsLoading } = useMyResults();
  const { data: feeStatuses = [], isLoading: feesLoading } = useMyFeeStatus();
  const { data: notices = [], isLoading: noticesLoading } = useNoticesByRole();
  const { data: unreadCount } = useUnreadCount();
  const { data: exams = [], isLoading: examsLoading } = useExams(
    (studentProfile == null ? void 0 : studentProfile.classId) ?? void 0
  );
  const presentCount = attendance.filter(
    (a) => a.status === AttendanceStatus.present
  ).length;
  const attendancePct = attendance.length > 0 ? presentCount / attendance.length * 100 : 0;
  const totalFeesDue = feeStatuses.reduce(
    (sum, f) => sum + f.feeStructure.amount,
    0
  );
  const pendingBalance = feeStatuses.reduce((sum, f) => sum + f.balance, 0);
  const hasPending = feeStatuses.some(
    (f) => f.status === PaymentStatus.pending || f.status === PaymentStatus.partial
  );
  const recentResults = [...results].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 5);
  const today = /* @__PURE__ */ new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const upcomingExams = exams.filter((e) => {
    const d = new Date(e.examDate);
    return d >= today && d <= nextWeek;
  }).sort(
    (a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime()
  );
  const unread = Number(unreadCount ?? 0n);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { pageTitle: "Dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-7 h-7 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground font-display", children: [
            "Welcome back, ",
            (profile == null ? void 0 : profile.name) ?? "Student",
            "!"
          ] }),
          profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 mt-1" }) : studentProfile ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
            "Roll No:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: studentProfile.rollNumber })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
          }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground bg-muted/40 px-4 py-2 rounded-lg shrink-0", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "My Dashboard",
        subtitle: "Your academic snapshot",
        breadcrumb: ["Student", "Dashboard"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-grid mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Attendance Rate",
          value: attendanceLoading ? "—" : formatPercent(attendancePct),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5" }),
          variant: "primary",
          subtitle: attendanceLoading ? "Loading..." : `${presentCount} of ${attendance.length} days present`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Fee Status",
          value: feesLoading ? "—" : hasPending ? "Pending" : "Paid",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-5 h-5" }),
          variant: feesLoading ? "default" : hasPending ? "danger" : "success",
          subtitle: feesLoading ? "Loading..." : hasPending ? `₹${pendingBalance.toLocaleString("en-IN")} outstanding` : "All fees cleared"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Pending Fees",
          value: feesLoading ? "—" : `₹${pendingBalance.toLocaleString("en-IN")}`,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }),
          variant: feesLoading ? "default" : pendingBalance > 0 ? "warning" : "success",
          subtitle: feesLoading ? "Loading..." : `of ₹${totalFeesDue.toLocaleString("en-IN")} total`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Unread Notices",
          value: String(unread),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5" }),
          variant: unread > 0 ? "warning" : "default",
          subtitle: unread > 0 ? "Click Notices to read" : "You're all caught up"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-primary" }),
            "Recent Results"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/student/results",
              "data-ocid": "view-all-results",
              className: "text-xs text-primary hover:underline",
              children: "View all →"
            }
          )
        ] }),
        resultsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, { rows: 5 }) : recentResults.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-32 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-8 h-8 text-muted-foreground/40 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No exam results yet" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3 text-left text-xs font-semibold text-muted-foreground", children: "Exam" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3 text-left text-xs font-semibold text-muted-foreground", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3 text-right text-xs font-semibold text-muted-foreground", children: "Marks" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-3 text-center text-xs font-semibold text-muted-foreground", children: "Grade" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 text-center text-xs font-semibold text-muted-foreground", children: "Status" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: recentResults.map((r) => {
            const examInfo = exams.find((e) => e.id === r.examId);
            const passed = r.percentage >= 35;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 pr-3 font-medium text-foreground", children: (examInfo == null ? void 0 : examInfo.name) ?? `Exam #${r.examId}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 pr-3 text-muted-foreground text-xs", children: examInfo ? formatDateStr(examInfo.examDate) : formatDate(r.createdAt) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 pr-3 text-right font-mono text-xs", children: [
                    r.marksObtained,
                    "/",
                    examInfo ? Number(examInfo.totalMarks) : "—"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: cn(
                        "py-2.5 pr-3 text-center font-bold text-sm",
                        gradeColor(r.grade)
                      ),
                      children: r.grade
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatusBadge,
                    {
                      variant: passed ? "success" : "danger",
                      label: passed ? "Pass" : "Fail"
                    }
                  ) })
                ]
              },
              r.id.toString()
            );
          }) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent" }),
          "Upcoming Exams",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-normal", children: "(next 7 days)" })
        ] }) }),
        examsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, { rows: 3 }) : upcomingExams.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-32 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-accent/40 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No exams in the next 7 days" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Enjoy your break!" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: upcomingExams.map((exam) => {
          const daysLeft = Math.ceil(
            (new Date(exam.examDate).getTime() - today.getTime()) / (1e3 * 60 * 60 * 24)
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `upcoming-exam-${exam.id}`,
              className: "flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/60",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: exam.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: exam.subject })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 ml-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: formatDateStr(exam.examDate) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "text-xs font-medium",
                        daysLeft <= 2 ? "text-destructive" : "text-muted-foreground"
                      ),
                      children: daysLeft === 0 ? "Today!" : daysLeft === 1 ? "Tomorrow" : `in ${daysLeft} days`
                    }
                  )
                ] })
              ]
            },
            exam.id.toString()
          );
        }) })
      ] })
    ] }),
    (noticesLoading || notices.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-yellow-600" }),
          "Recent Notices",
          unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full font-bold", children: [
            unread,
            " new"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/student/notices",
            "data-ocid": "view-all-notices",
            className: "text-xs text-primary hover:underline",
            children: "View all →"
          }
        )
      ] }),
      noticesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, { rows: 3 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: notices.slice(0, 4).map((notice) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/student/notices",
          "data-ocid": `notice-item-${notice.id}`,
          className: "flex items-start gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: notice.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(notice.publishDate) })
            ] }),
            !notice.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "inactive", label: "Expired" })
          ]
        },
        notice.id.toString()
      )) })
    ] })
  ] });
}
export {
  StudentDashboardPage as default
};
