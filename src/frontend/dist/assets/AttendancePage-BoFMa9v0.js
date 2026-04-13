import { d as createLucideIcon, r as reactExports, w as todayISO, j as jsxRuntimeExports, e as cn, A as AttendanceStatus, c as ue } from "./index-BpChTRr_.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { a as useListUsers, P as PageHeader, C as CalendarCheck } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { B as Button } from "./button-eIPhSb42.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { a as useAttendanceByDate, b as useMarkAttendance } from "./useAttendance-DeQpX6Xo.js";
import { u as useClasses, b as useSections } from "./useClasses-i0ffol1S.js";
import { u as useStudents } from "./useStudents-DZ8l8kcs.js";
import { T as TeacherLayout } from "./TeacherLayout-7btIOtVz.js";
import { C as CircleCheck } from "./circle-check-D_aOodbp.js";
import { C as Clock } from "./clock-Yh1DrnOD.js";
import "./graduation-cap-A3BzamBV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
const STATUS_OPTIONS = [
  {
    value: "present",
    label: "Present",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
    style: "bg-accent/15 text-accent border-accent/30 hover:bg-accent/25"
  },
  {
    value: "absent",
    label: "Absent",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3.5 h-3.5" }),
    style: "bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/25"
  },
  {
    value: "late",
    label: "Late",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
    style: "bg-yellow-50 text-yellow-700 border-yellow-300 hover:bg-yellow-100"
  }
];
function StatusToggle({
  value,
  onChange,
  disabled
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: STATUS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      disabled,
      onClick: () => onChange(opt.value),
      "data-ocid": `status-toggle-${opt.value}`,
      className: cn(
        "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold border transition-smooth",
        value === opt.value ? opt.style : "bg-muted/50 text-muted-foreground border-border hover:bg-muted",
        disabled && "opacity-50 cursor-not-allowed"
      ),
      children: [
        opt.icon,
        opt.label
      ]
    },
    opt.value
  )) });
}
function TeacherAttendancePage() {
  const [date, setDate] = reactExports.useState(todayISO());
  const [classId, setClassId] = reactExports.useState(null);
  const [sectionId, setSectionId] = reactExports.useState(null);
  const [rows, setRows] = reactExports.useState([]);
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const { data: classes = [], isLoading: classesLoading } = useClasses();
  const { data: sections = [] } = useSections(classId ?? void 0);
  const { data: studentsResp, isLoading: studentsLoading } = useStudents(
    classId && sectionId ? { classId, sectionId } : { classId: classId ?? void 0 },
    1n,
    100n
  );
  const students = (studentsResp == null ? void 0 : studentsResp.students) ?? [];
  const { data: users = [] } = useListUsers();
  const userMap = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const u of users) {
      m.set(u.principalId.toString(), { name: u.name, email: u.email });
    }
    return m;
  }, [users]);
  const { data: existingAttendance = [], isLoading: attendanceLoading } = useAttendanceByDate(classId, sectionId, date);
  const markAttendance = useMarkAttendance();
  reactExports.useEffect(() => {
    if (!classId || !sectionId) {
      setRows([]);
      return;
    }
    const attendanceMap = new Map(
      existingAttendance.map((a) => [
        a.studentId.toString(),
        a.status
      ])
    );
    const newRows = students.map((s) => {
      var _a;
      return {
        studentId: s.id,
        name: ((_a = userMap.get(s.userId.toString())) == null ? void 0 : _a.name) ?? s.rollNumber,
        rollNumber: s.rollNumber,
        status: attendanceMap.get(s.id.toString()) ?? "present"
      };
    });
    setRows(newRows);
  }, [students, existingAttendance, classId, sectionId, userMap]);
  const alreadyMarked = existingAttendance.length > 0;
  const presentCount = rows.filter((r) => r.status === "present").length;
  const absentCount = rows.filter((r) => r.status === "absent").length;
  const lateCount = rows.filter((r) => r.status === "late").length;
  const isReady = !!classId && !!sectionId && rows.length > 0;
  function handleStatusChange(studentId, status) {
    setRows(
      (prev) => prev.map((r) => r.studentId === studentId ? { ...r, status } : r)
    );
  }
  function handleSelectAll(status) {
    setRows((prev) => prev.map((r) => ({ ...r, status })));
  }
  async function handleSubmit() {
    if (!classId || !sectionId) return;
    setIsSubmitting(true);
    let failed = 0;
    for (const row of rows) {
      try {
        const statusMap = {
          present: AttendanceStatus.present,
          absent: AttendanceStatus.absent,
          late: AttendanceStatus.late
        };
        await markAttendance.mutateAsync({
          studentId: row.studentId,
          classId,
          sectionId,
          date,
          status: statusMap[row.status]
        });
      } catch {
        failed++;
      }
    }
    setIsSubmitting(false);
    if (failed === 0) {
      ue.success("Attendance submitted successfully!", {
        description: `${rows.length} students processed for ${date}`
      });
    } else {
      ue.error(`${failed} entries failed to submit`, {
        description: "Some attendance records may already exist"
      });
    }
  }
  const isLoading = studentsLoading || attendanceLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(TeacherLayout, { pageTitle: "Mark Attendance", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Mark Attendance",
        subtitle: "Record daily student attendance for your classes",
        breadcrumb: ["Teacher", "Attendance"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-4 text-sm", children: "Select Class & Date" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "attendance-date",
              className: "text-xs text-muted-foreground font-medium",
              children: "Date"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "attendance-date",
              type: "date",
              value: date,
              onChange: (e) => setDate(e.target.value),
              "data-ocid": "attendance-date-picker",
              className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "attendance-class",
              className: "text-xs text-muted-foreground font-medium",
              children: "Class"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "attendance-class",
              value: (classId == null ? void 0 : classId.toString()) ?? "",
              onChange: (e) => {
                setClassId(e.target.value ? BigInt(e.target.value) : null);
                setSectionId(null);
                setRows([]);
              },
              "data-ocid": "attendance-class-select",
              disabled: classesLoading,
              className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Class" }),
                classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
              ]
            }
          )
        ] }),
        classId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "attendance-section",
              className: "text-xs text-muted-foreground font-medium",
              children: "Section"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "attendance-section",
              value: (sectionId == null ? void 0 : sectionId.toString()) ?? "",
              onChange: (e) => setSectionId(e.target.value ? BigInt(e.target.value) : null),
              "data-ocid": "attendance-section-select",
              className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Section" }),
                sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id.toString(), children: s.name }, s.id.toString()))
              ]
            }
          )
        ] })
      ] })
    ] }),
    isReady && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-sm font-medium text-accent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
          presentCount,
          " Present"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-sm font-medium text-destructive", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4" }),
          absentCount,
          " Absent"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-sm font-medium text-yellow-700", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
          lateCount,
          " Late"
        ] })
      ] }),
      alreadyMarked && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "info", label: "Already Marked" })
    ] }),
    !classId || !sectionId ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-8 h-8" }),
        title: "Select class and section",
        description: "Choose a class and section above to load the student list"
      }
    ) }) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-5 space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) }) : rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-8 h-8" }),
        title: "No students found",
        description: "No students enrolled in this class/section"
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-5 py-3 border-b border-border bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mr-2", children: "Mark all:" }),
        STATUS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => handleSelectAll(opt.value),
            "data-ocid": `bulk-${opt.value}`,
            className: cn(
              "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold border transition-smooth",
              opt.style
            ),
            children: [
              opt.icon,
              "All ",
              opt.label
            ]
          },
          opt.value
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Student Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Roll No." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: rows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/20 transition-colors",
            "data-ocid": "student-attendance-row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground text-xs", children: idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 font-medium text-foreground", children: row.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground text-xs font-mono", children: row.rollNumber }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusToggle,
                {
                  value: row.status,
                  onChange: (s) => handleStatusChange(row.studentId, s),
                  disabled: isSubmitting
                }
              ) })
            ]
          },
          row.studentId.toString()
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-t border-border bg-muted/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          rows.length,
          " students · ",
          date
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSubmit,
            disabled: isSubmitting || !isReady,
            "data-ocid": "submit-attendance-btn",
            className: "bg-primary text-primary-foreground",
            children: isSubmitting ? "Submitting..." : alreadyMarked ? "Update Attendance" : "Submit Attendance"
          }
        )
      ] })
    ] })
  ] });
}
export {
  TeacherAttendancePage as default
};
