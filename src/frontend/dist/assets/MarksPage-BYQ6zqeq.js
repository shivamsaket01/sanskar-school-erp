import { r as reactExports, j as jsxRuntimeExports, e as cn, c as ue } from "./index-BpChTRr_.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { a as useListUsers, P as PageHeader } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { B as Button } from "./button-eIPhSb42.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { u as useClasses, b as useSections } from "./useClasses-i0ffol1S.js";
import { u as useExams, a as useExamResults, d as useEnterMarks } from "./useExams-Ca8FVlAJ.js";
import { u as useStudents } from "./useStudents-DZ8l8kcs.js";
import { T as TeacherLayout, P as PenLine } from "./TeacherLayout-7btIOtVz.js";
import "./graduation-cap-A3BzamBV.js";
function getGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
}
function gradeVariant(grade) {
  if (grade === "A+" || grade === "A") return "success";
  if (grade === "B+" || grade === "B") return "info";
  if (grade === "C" || grade === "D") return "warning";
  if (grade === "F") return "danger";
  return "default";
}
function TeacherMarksPage() {
  const [classId, setClassId] = reactExports.useState(null);
  const [sectionId, setSectionId] = reactExports.useState(null);
  const [examId, setExamId] = reactExports.useState(null);
  const [rows, setRows] = reactExports.useState([]);
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const { data: classes = [], isLoading: classesLoading } = useClasses();
  const { data: sections = [] } = useSections(classId ?? void 0);
  const { data: exams = [], isLoading: examsLoading } = useExams(
    classId ?? void 0
  );
  const { data: studentsResp, isLoading: studentsLoading } = useStudents(
    classId && sectionId ? { classId, sectionId } : classId ? { classId } : {},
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
  const { data: existingResults = [], isLoading: resultsLoading } = useExamResults(examId);
  const enterMarks = useEnterMarks();
  const selectedExam = reactExports.useMemo(
    () => exams.find((e) => e.id === examId) ?? null,
    [exams, examId]
  );
  reactExports.useEffect(() => {
    if (!examId || students.length === 0) {
      setRows([]);
      return;
    }
    const resultsMap = new Map(
      existingResults.map((r) => [r.studentId.toString(), r])
    );
    setRows(
      students.map((s) => {
        var _a;
        const existing = resultsMap.get(s.id.toString());
        return {
          studentId: s.id,
          rollNumber: s.rollNumber,
          name: ((_a = userMap.get(s.userId.toString())) == null ? void 0 : _a.name) ?? s.rollNumber,
          marks: existing ? String(existing.marksObtained) : "",
          existingMarks: existing == null ? void 0 : existing.marksObtained,
          existingGrade: existing == null ? void 0 : existing.grade,
          existingPercentage: existing == null ? void 0 : existing.percentage
        };
      })
    );
  }, [students, existingResults, examId, userMap]);
  function handleMarksChange(studentId, value) {
    setRows(
      (prev) => prev.map((r) => r.studentId === studentId ? { ...r, marks: value } : r)
    );
  }
  const totalMarks = selectedExam ? Number(selectedExam.totalMarks) : 100;
  async function handleSubmit() {
    if (!examId) return;
    const invalid = rows.filter(
      (r) => r.marks !== "" && (Number(r.marks) < 0 || Number(r.marks) > totalMarks)
    );
    if (invalid.length > 0) {
      ue.error(`Invalid marks: must be between 0 and ${totalMarks}`);
      return;
    }
    const toSubmit = rows.filter((r) => r.marks !== "");
    if (toSubmit.length === 0) {
      ue.error("No marks entered");
      return;
    }
    setIsSubmitting(true);
    let failed = 0;
    for (const row of toSubmit) {
      try {
        await enterMarks.mutateAsync({
          studentId: row.studentId,
          examId,
          marksObtained: Number(row.marks),
          remarks: ""
        });
      } catch {
        failed++;
      }
    }
    setIsSubmitting(false);
    if (failed === 0) {
      ue.success(`Marks submitted for ${toSubmit.length} students!`);
    } else {
      ue.error(`${failed} entries failed`, {
        description: "Some marks may already be entered"
      });
    }
  }
  const isLoading = studentsLoading || resultsLoading;
  const isReady = !!examId && rows.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(TeacherLayout, { pageTitle: "Enter Marks", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Enter Exam Marks",
        subtitle: "Record student exam results and grades",
        breadcrumb: ["Teacher", "Marks"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-4 text-sm", children: "Select Exam & Class" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "marks-class",
              className: "text-xs text-muted-foreground font-medium",
              children: "Class"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "marks-class",
              value: (classId == null ? void 0 : classId.toString()) ?? "",
              onChange: (e) => {
                setClassId(e.target.value ? BigInt(e.target.value) : null);
                setSectionId(null);
                setExamId(null);
                setRows([]);
              },
              "data-ocid": "marks-class-select",
              disabled: classesLoading,
              className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Classes" }),
                classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
              ]
            }
          )
        ] }),
        classId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "marks-section",
              className: "text-xs text-muted-foreground font-medium",
              children: "Section"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "marks-section",
              value: (sectionId == null ? void 0 : sectionId.toString()) ?? "",
              onChange: (e) => setSectionId(e.target.value ? BigInt(e.target.value) : null),
              "data-ocid": "marks-section-select",
              className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Sections" }),
                sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.id.toString(), children: s.name }, s.id.toString()))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "marks-exam",
              className: "text-xs text-muted-foreground font-medium",
              children: "Exam"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "marks-exam",
              value: (examId == null ? void 0 : examId.toString()) ?? "",
              onChange: (e) => setExamId(e.target.value ? BigInt(e.target.value) : null),
              "data-ocid": "marks-exam-select",
              disabled: examsLoading,
              className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[180px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Exam" }),
                exams.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: e.id.toString(), children: [
                  e.name,
                  " — ",
                  e.subject,
                  " (",
                  e.examDate,
                  ")"
                ] }, e.id.toString()))
              ]
            }
          )
        ] })
      ] }),
      selectedExam && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/20", children: [
          "Subject: ",
          selectedExam.subject
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-muted text-foreground border border-border", children: [
          "Date: ",
          selectedExam.examDate
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-accent/10 text-accent border border-accent/20", children: [
          "Total Marks: ",
          totalMarks
        ] })
      ] })
    ] }),
    !examId ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-8 h-8" }),
        title: "Select an exam",
        description: "Choose a class and exam above to load the student list"
      }
    ) }) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-5 space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) }) : rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-8 h-8" }),
        title: "No students found",
        description: "No students enrolled in the selected class/section"
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide w-10", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Student Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Roll No." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: [
            "Marks (/",
            totalMarks,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "%" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Grade" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: rows.map((row, idx) => {
          const marksNum = row.marks !== "" ? Number(row.marks) : null;
          const isInvalid = marksNum !== null && (marksNum < 0 || marksNum > totalMarks);
          const pct = marksNum !== null && !isInvalid ? marksNum / totalMarks * 100 : null;
          const grade = pct !== null ? getGrade(pct) : null;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: cn(
                "transition-colors",
                isInvalid ? "bg-destructive/5" : "hover:bg-muted/20"
              ),
              "data-ocid": "marks-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-muted-foreground text-xs", children: idx + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 font-medium text-foreground", children: row.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-muted-foreground text-xs font-mono", children: row.rollNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "number",
                      min: 0,
                      max: totalMarks,
                      value: row.marks,
                      placeholder: row.existingMarks !== void 0 ? String(row.existingMarks) : "—",
                      onChange: (e) => handleMarksChange(row.studentId, e.target.value),
                      "data-ocid": "marks-input",
                      className: cn(
                        "w-20 border rounded-lg px-2 py-1.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring",
                        isInvalid ? "border-destructive focus:ring-destructive" : "border-input"
                      )
                    }
                  ),
                  row.existingMarks !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-xs text-muted-foreground", children: [
                    "(was ",
                    row.existingMarks,
                    ")"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-sm text-muted-foreground", children: pct !== null ? `${pct.toFixed(1)}%` : row.existingPercentage !== void 0 ? `${row.existingPercentage.toFixed(1)}%` : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3", children: grade ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    variant: gradeVariant(grade),
                    label: grade
                  }
                ) : row.existingGrade ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    variant: gradeVariant(row.existingGrade),
                    label: row.existingGrade
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" }) })
              ]
            },
            row.studentId.toString()
          );
        }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-t border-border bg-muted/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          rows.filter((r) => r.marks !== "").length,
          " of ",
          rows.length,
          " ",
          "entries filled"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSubmit,
            disabled: isSubmitting || !isReady,
            "data-ocid": "submit-marks-btn",
            className: "bg-primary text-primary-foreground",
            children: isSubmitting ? "Submitting..." : "Submit Marks"
          }
        )
      ] })
    ] })
  ] });
}
export {
  TeacherMarksPage as default
};
