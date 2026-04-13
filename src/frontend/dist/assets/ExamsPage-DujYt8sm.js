import { r as reactExports, j as jsxRuntimeExports, f as formatDateStr, c as ue } from "./index-BpChTRr_.js";
import { D as DataTable } from "./DataTable-DjuegXML.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { P as PageHeader } from "./useNotices-BpxGyKHj.js";
import { B as Button } from "./button-eIPhSb42.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BgyfoIIP.js";
import { L as Label, I as Input } from "./input-BN4D7qwx.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-znte_FgA.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { u as useClasses } from "./useClasses-i0ffol1S.js";
import { u as useExams, a as useExamResults, b as useCreateExam, c as useUpdateExam } from "./useExams-Ca8FVlAJ.js";
import { A as AdminLayout, F as FileText } from "./AdminLayout-69T7nZCs.js";
import { P as Plus } from "./plus-D5eHtDzP.js";
import { B as BookOpen } from "./book-open-C-LZNoAG.js";
import { P as Pen } from "./pen-CigafD7_.js";
import { T as Trash2 } from "./trash-2-CJW42LPp.js";
import { C as ChevronLeft } from "./chevron-left-BqlghVAa.js";
import "./search-BUntNAC5.js";
import "./chevron-right-BAD9r6Ha.js";
import "./index-Db7EJzKE.js";
import "./index-CnEr-8Uk.js";
import "./graduation-cap-A3BzamBV.js";
import "./index-CYntVpfN.js";
import "./dollar-sign-Bt2s_zzZ.js";
function AddExamModal({ open, onClose, classes }) {
  const [name, setName] = reactExports.useState("");
  const [subject, setSubject] = reactExports.useState("");
  const [classId, setClassId] = reactExports.useState("");
  const [examDate, setExamDate] = reactExports.useState("");
  const [totalMarks, setTotalMarks] = reactExports.useState("100");
  const { mutateAsync, isPending } = useCreateExam();
  async function handleSubmit(e) {
    e.preventDefault();
    if (!classId) return ue.error("Please select a class");
    try {
      await mutateAsync({
        name,
        subject,
        classId: BigInt(classId),
        examDate,
        totalMarks: BigInt(totalMarks)
      });
      ue.success("Exam created successfully");
      onClose();
      resetForm();
    } catch {
      ue.error("Failed to create exam");
    }
  }
  function resetForm() {
    setName("");
    setSubject("");
    setClassId("");
    setExamDate("");
    setTotalMarks("100");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Exam" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "exam-name", children: "Exam Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "exam-name",
            "data-ocid": "exam-name-input",
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "e.g. Mid-Term Examination",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "exam-subject", children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "exam-subject",
              "data-ocid": "exam-subject-input",
              value: subject,
              onChange: (e) => setSubject(e.target.value),
              placeholder: "e.g. Mathematics",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "exam-class", children: "Class" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classId, onValueChange: setClassId, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "exam-class", "data-ocid": "exam-class-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select class" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString())) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "exam-date", children: "Exam Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "exam-date",
              "data-ocid": "exam-date-input",
              type: "date",
              value: examDate,
              onChange: (e) => setExamDate(e.target.value),
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "exam-marks", children: "Total Marks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "exam-marks",
              "data-ocid": "exam-marks-input",
              type: "number",
              min: "1",
              value: totalMarks,
              onChange: (e) => setTotalMarks(e.target.value),
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "exam-submit-btn",
            children: isPending ? "Creating…" : "Create Exam"
          }
        )
      ] })
    ] })
  ] }) });
}
function EditExamModal({ open, onClose, exam, classes }) {
  const [name, setName] = reactExports.useState(exam.name);
  const [subject, setSubject] = reactExports.useState(exam.subject);
  const [classId, setClassId] = reactExports.useState(exam.classId.toString());
  const [examDate, setExamDate] = reactExports.useState(exam.examDate);
  const [totalMarks, setTotalMarks] = reactExports.useState(String(Number(exam.totalMarks)));
  const { mutateAsync, isPending } = useUpdateExam();
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await mutateAsync({
        id: exam.id,
        req: {
          name: name !== exam.name ? name : void 0,
          subject: subject !== exam.subject ? subject : void 0,
          examDate: examDate !== exam.examDate ? examDate : void 0,
          totalMarks: String(Number(exam.totalMarks)) !== totalMarks ? BigInt(totalMarks) : void 0
        }
      });
      ue.success("Exam updated successfully");
      onClose();
    } catch {
      ue.error("Failed to update exam");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Exam" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-exam-name", children: "Exam Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "edit-exam-name",
            "data-ocid": "edit-exam-name-input",
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "e.g. Mid-Term Examination",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-exam-subject", children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-exam-subject",
              "data-ocid": "edit-exam-subject-input",
              value: subject,
              onChange: (e) => setSubject(e.target.value),
              placeholder: "e.g. Mathematics",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-exam-class", children: "Class" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classId, onValueChange: setClassId, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                id: "edit-exam-class",
                "data-ocid": "edit-exam-class-select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select class" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString())) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-exam-date", children: "Exam Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-exam-date",
              "data-ocid": "edit-exam-date-input",
              type: "date",
              value: examDate,
              onChange: (e) => setExamDate(e.target.value),
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-exam-marks", children: "Total Marks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-exam-marks",
              "data-ocid": "edit-exam-marks-input",
              type: "number",
              min: "1",
              value: totalMarks,
              onChange: (e) => setTotalMarks(e.target.value),
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "edit-exam-submit-btn",
            children: isPending ? "Saving…" : "Save Changes"
          }
        )
      ] })
    ] })
  ] }) });
}
function gradeColor(grade) {
  const g = grade.toUpperCase();
  if (g === "A+" || g === "A") return "text-accent font-semibold";
  if (g === "B+" || g === "B") return "text-primary font-semibold";
  if (g === "C" || g === "D") return "text-yellow-600 font-semibold";
  return "text-destructive font-semibold";
}
function ExamResultsPanel({ exam, classMap, onBack }) {
  const { data: results = [], isLoading } = useExamResults(exam.id);
  const resultColumns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
        "#",
        row.studentId.toString()
      ] })
    },
    {
      key: "marksObtained",
      header: "Marks Obtained",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
        row.marksObtained,
        " / ",
        Number(exam.totalMarks)
      ] })
    },
    {
      key: "percentage",
      header: "Percentage",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
        row.percentage.toFixed(1),
        "%"
      ] })
    },
    {
      key: "grade",
      header: "Grade",
      align: "center",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: gradeColor(row.grade), children: row.grade })
    },
    {
      key: "remarks",
      header: "Remarks",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: row.remarks || "—" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": "results-back-btn",
        onClick: onBack,
        className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
          "Back to Exams"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-5 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start gap-x-8 gap-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Exam" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground font-display", children: exam.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Subject" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: exam.subject })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Class" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: classMap[exam.classId.toString()] ?? `Class ${exam.classId}` })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: formatDateStr(exam.examDate) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Total Marks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: Number(exam.totalMarks) })
      ] }),
      !isLoading && results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Appeared" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: results.length })
      ] })
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: ["r1", "r2", "r3", "r4", "r5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, k)) }) : results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8" }),
        title: "No results yet",
        description: "Results will appear here once marks are entered for this exam."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        columns: resultColumns,
        data: results,
        loading: isLoading,
        rowKey: (row) => row.id.toString(),
        emptyMessage: "No results found."
      }
    )
  ] });
}
function ExamsPage() {
  const [showModal, setShowModal] = reactExports.useState(false);
  const [editingExam, setEditingExam] = reactExports.useState(null);
  const [viewingExam, setViewingExam] = reactExports.useState(null);
  const [filterClassId, setFilterClassId] = reactExports.useState("all");
  const { data: allExams = [], isLoading } = useExams();
  const { data: classes = [] } = useClasses();
  const classMap = Object.fromEntries(
    classes.map((c) => [c.id.toString(), c.name])
  );
  const filteredExams = filterClassId === "all" ? allExams : allExams.filter((e) => e.classId.toString() === filterClassId);
  const examColumns = [
    {
      key: "name",
      header: "Exam Name",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: row.name })
    },
    {
      key: "subject",
      header: "Subject"
    },
    {
      key: "classId",
      header: "Class",
      render: (_, row) => classMap[row.classId.toString()] ?? `Class ${row.classId}`
    },
    {
      key: "examDate",
      header: "Date",
      render: (_, row) => formatDateStr(row.examDate)
    },
    {
      key: "totalMarks",
      header: "Total Marks",
      align: "center",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: Number(row.totalMarks) })
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "view-results-btn",
            onClick: (e) => {
              e.stopPropagation();
              setViewingExam(row);
            },
            className: "flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 px-2 py-1.5 rounded hover:bg-primary/10 transition-colors",
            title: "View Results",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5" }),
              "Results"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "edit-exam-btn",
            onClick: (e) => {
              e.stopPropagation();
              setEditingExam(row);
            },
            className: "p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors",
            title: "Edit exam",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "delete-exam-btn",
            onClick: (e) => e.stopPropagation(),
            className: "p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors",
            title: "Delete exam",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Exams", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: viewingExam ? `Results — ${viewingExam.name}` : "Exams & Results",
        subtitle: viewingExam ? void 0 : "Manage exam schedules and view student results",
        breadcrumb: viewingExam ? ["Admin", "Exams", "Results"] : ["Admin", "Exams"],
        action: !viewingExam ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "add-exam-btn", onClick: () => setShowModal(true), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
          "Add Exam"
        ] }) : void 0
      }
    ),
    viewingExam ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      ExamResultsPanel,
      {
        exam: viewingExam,
        classMap,
        onBack: () => setViewingExam(null)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterClassId, onValueChange: setFilterClassId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-44", "data-ocid": "exam-filter-class", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Classes" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Classes" }),
            classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString()))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground ml-auto", children: [
          filteredExams.length,
          " exam",
          filteredExams.length !== 1 ? "s" : ""
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: ["e1", "e2", "e3", "e4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, k)) }) : filteredExams.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8" }),
          title: "No exams found",
          description: filterClassId !== "all" ? "No exams for the selected class. Try a different filter." : "Create the first exam to start tracking results.",
          action: filterClassId === "all" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setShowModal(true),
              "data-ocid": "empty-add-exam-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
                " Add Exam"
              ]
            }
          ) : void 0
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        DataTable,
        {
          columns: examColumns,
          data: filteredExams,
          loading: isLoading,
          rowKey: (row) => row.id.toString(),
          emptyMessage: "No exams match the current filter."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddExamModal,
      {
        open: showModal,
        onClose: () => setShowModal(false),
        classes
      }
    ),
    editingExam && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditExamModal,
      {
        open: !!editingExam,
        onClose: () => setEditingExam(null),
        exam: editingExam,
        classes
      }
    )
  ] });
}
export {
  ExamsPage as default
};
