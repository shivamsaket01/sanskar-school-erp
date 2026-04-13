import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, s as formatCurrency, f as formatDateStr, o as currentAcademicYear, c as ue } from "./index-BpChTRr_.js";
import { D as DataTable } from "./DataTable-DjuegXML.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { P as PageHeader, X } from "./useNotices-BpxGyKHj.js";
import { S as StatCard } from "./StatCard-nhjkjCpa.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { B as Button } from "./button-eIPhSb42.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BgyfoIIP.js";
import { L as Label, I as Input } from "./input-BN4D7qwx.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-znte_FgA.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Wk0iT45z.js";
import { T as Textarea } from "./textarea-ByNzfboI.js";
import { u as useClasses } from "./useClasses-i0ffol1S.js";
import { a as useFeeSummary, b as useFeeStructures, c as useFeePayments, d as useCreateFeeStructure, e as useRecordPayment } from "./useFees-B9NLdzV3.js";
import { u as useStudents } from "./useStudents-DZ8l8kcs.js";
import { A as AdminLayout } from "./AdminLayout-69T7nZCs.js";
import { D as DollarSign } from "./dollar-sign-Bt2s_zzZ.js";
import { T as TrendingUp } from "./trending-up-kKL7fp7M.js";
import { C as CircleAlert } from "./circle-alert-BsLz7-ba.js";
import { P as Plus } from "./plus-D5eHtDzP.js";
import { S as Search } from "./search-BUntNAC5.js";
import "./chevron-left-BqlghVAa.js";
import "./chevron-right-BAD9r6Ha.js";
import "./index-Db7EJzKE.js";
import "./index-CnEr-8Uk.js";
import "./graduation-cap-A3BzamBV.js";
import "./index-CYntVpfN.js";
import "./book-open-C-LZNoAG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
  ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
];
const Percent = createLucideIcon("percent", __iconNode);
function FeeStructureModal({ open, onClose, classes }) {
  const [classId, setClassId] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [dueDate, setDueDate] = reactExports.useState("");
  const [academicYear, setAcademicYear] = reactExports.useState(currentAcademicYear());
  const { mutateAsync, isPending } = useCreateFeeStructure();
  async function handleSubmit(e) {
    e.preventDefault();
    if (!classId) return ue.error("Please select a class");
    try {
      await mutateAsync({
        classId: BigInt(classId),
        amount: Number(amount),
        description,
        dueDate,
        academicYear
      });
      ue.success("Fee structure created");
      onClose();
      resetForm();
    } catch {
      ue.error("Failed to create fee structure");
    }
  }
  function resetForm() {
    setClassId("");
    setAmount("");
    setDescription("");
    setDueDate("");
    setAcademicYear(currentAcademicYear());
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add Fee Structure" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fs-class", children: "Class" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: classId, onValueChange: setClassId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "fs-class", "data-ocid": "fs-class-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select class" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString())) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fs-amount", children: "Amount (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fs-amount",
            "data-ocid": "fs-amount-input",
            type: "number",
            min: "0",
            step: "0.01",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
            placeholder: "e.g. 15000",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fs-description", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fs-description",
            "data-ocid": "fs-desc-input",
            value: description,
            onChange: (e) => setDescription(e.target.value),
            placeholder: "e.g. Tuition Fee Q1",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fs-due", children: "Due Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "fs-due",
              "data-ocid": "fs-due-input",
              type: "date",
              value: dueDate,
              onChange: (e) => setDueDate(e.target.value),
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fs-year", children: "Academic Year" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "fs-year",
              "data-ocid": "fs-year-input",
              value: academicYear,
              onChange: (e) => setAcademicYear(e.target.value),
              placeholder: "2024-2025",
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
            "data-ocid": "fs-submit-btn",
            children: isPending ? "Creating…" : "Create Structure"
          }
        )
      ] })
    ] })
  ] }) });
}
function RecordPaymentModal({
  open,
  onClose,
  feeStructures,
  classMap
}) {
  const [studentSearch, setStudentSearch] = reactExports.useState("");
  const [selectedStudentId, setSelectedStudentId] = reactExports.useState("");
  const [feeStructureId, setFeeStructureId] = reactExports.useState("");
  const [amountPaid, setAmountPaid] = reactExports.useState("");
  const [paymentMethod, setPaymentMethod] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const { data: studentsData } = useStudents(
    studentSearch ? { searchName: studentSearch } : {},
    1n,
    10n
  );
  const { mutateAsync, isPending } = useRecordPayment();
  const students = (studentsData == null ? void 0 : studentsData.students) ?? [];
  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedStudentId) return ue.error("Please select a student");
    if (!feeStructureId) return ue.error("Please select a fee structure");
    if (!paymentMethod) return ue.error("Please select payment method");
    try {
      await mutateAsync({
        studentId: BigInt(selectedStudentId),
        feeStructureId: BigInt(feeStructureId),
        amountPaid: Number(amountPaid),
        paymentMethod,
        notes
      });
      ue.success("Payment recorded successfully");
      onClose();
      resetForm();
    } catch {
      ue.error("Failed to record payment");
    }
  }
  function resetForm() {
    setStudentSearch("");
    setSelectedStudentId("");
    setFeeStructureId("");
    setAmountPaid("");
    setPaymentMethod("");
    setNotes("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Record Payment" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Student" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "pay-student-search",
              className: "pl-9",
              placeholder: "Search student name…",
              value: studentSearch,
              onChange: (e) => {
                setStudentSearch(e.target.value);
                setSelectedStudentId("");
              }
            }
          )
        ] }),
        studentSearch && students.length > 0 && !selectedStudentId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border rounded-lg bg-card shadow-sm overflow-hidden max-h-40 overflow-y-auto", children: students.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "pay-student-option",
            className: "w-full text-left px-3 py-2 text-sm hover:bg-muted/50 transition-colors flex items-center justify-between",
            onClick: () => {
              setSelectedStudentId(s.id.toString());
              setStudentSearch(`ID: ${s.id} — Roll: ${s.rollNumber}`);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Roll: ",
                s.rollNumber
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: classMap[s.classId.toString()] ?? "" })
            ]
          },
          s.id.toString()
        )) }),
        selectedStudentId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-accent bg-accent/10 rounded px-2 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Student selected" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setSelectedStudentId("");
                setStudentSearch("");
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pay-structure", children: "Fee Structure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: feeStructureId, onValueChange: setFeeStructureId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "pay-structure",
              "data-ocid": "pay-structure-select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select fee structure" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: feeStructures.map((fs) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: fs.id.toString(), children: [
            fs.description,
            " —",
            " ",
            classMap[fs.classId.toString()] ?? `Class ${fs.classId}`,
            " (",
            formatCurrency(fs.amount),
            ")"
          ] }, fs.id.toString())) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pay-amount", children: "Amount Paid (₹)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "pay-amount",
              "data-ocid": "pay-amount-input",
              type: "number",
              min: "0",
              step: "0.01",
              value: amountPaid,
              onChange: (e) => setAmountPaid(e.target.value),
              placeholder: "0.00",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pay-method", children: "Payment Method" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: paymentMethod,
              onValueChange: (v) => setPaymentMethod(v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "pay-method", "data-ocid": "pay-method-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select method" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cash", children: "Cash" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "check", children: "Cheque" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "online", children: "Online" })
                ] })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pay-notes", children: "Notes (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "pay-notes",
            "data-ocid": "pay-notes-input",
            value: notes,
            onChange: (e) => setNotes(e.target.value),
            placeholder: "Transaction ID, cheque number, etc.",
            rows: 2
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "pay-submit-btn",
            children: isPending ? "Recording…" : "Record Payment"
          }
        )
      ] })
    ] })
  ] }) });
}
function FeesPage() {
  const [activeTab, setActiveTab] = reactExports.useState("structures");
  const [showFSModal, setShowFSModal] = reactExports.useState(false);
  const [showPayModal, setShowPayModal] = reactExports.useState(false);
  const [filterClass, setFilterClass] = reactExports.useState("all");
  const [filterStatus, setFilterStatus] = reactExports.useState("all");
  const { data: summary, isLoading: summaryLoading } = useFeeSummary();
  const { data: structures = [], isLoading: structuresLoading } = useFeeStructures();
  const { data: payments = [], isLoading: paymentsLoading } = useFeePayments();
  const { data: classes = [] } = useClasses();
  const classMap = Object.fromEntries(
    classes.map((c) => [c.id.toString(), c.name])
  );
  const percentPaid = summary && summary.totalFeesDue > 0 ? (summary.totalFeesCollected / summary.totalFeesDue * 100).toFixed(1) : "0.0";
  const filteredPayments = payments.filter((p) => {
    const fs = structures.find((s) => s.id === p.feeStructureId);
    const classMatch = filterClass === "all" || (fs == null ? void 0 : fs.classId.toString()) === filterClass;
    const statusMatch = filterStatus === "all" || p.status === filterStatus;
    return classMatch && statusMatch;
  });
  const fsColumns = [
    {
      key: "description",
      header: "Description",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: row.description })
    },
    {
      key: "classId",
      header: "Class",
      render: (_, row) => classMap[row.classId.toString()] ?? `Class ${row.classId}`
    },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatCurrency(row.amount) })
    },
    {
      key: "dueDate",
      header: "Due Date",
      render: (_, row) => formatDateStr(row.dueDate)
    },
    {
      key: "academicYear",
      header: "Academic Year",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: row.academicYear })
    }
  ];
  const payColumns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
        "#",
        row.studentId.toString()
      ] })
    },
    {
      key: "feeStructureId",
      header: "Fee Structure",
      render: (_, row) => {
        const fs = structures.find((s) => s.id === row.feeStructureId);
        return fs ? fs.description : `#${row.feeStructureId}`;
      }
    },
    {
      key: "class",
      header: "Class",
      render: (_, row) => {
        const fs = structures.find((s) => s.id === row.feeStructureId);
        return fs ? classMap[fs.classId.toString()] ?? "—" : "—";
      }
    },
    {
      key: "amountPaid",
      header: "Amount Paid",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: formatCurrency(row.amountPaid) })
    },
    {
      key: "paymentMethod",
      header: "Method",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "capitalize text-muted-foreground", children: row.paymentMethod })
    },
    {
      key: "status",
      header: "Status",
      render: (_, row) => {
        const map = {
          paid: "paid",
          pending: "pending",
          partial: "partial"
        };
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: map[row.status] ?? "default",
            label: row.status.charAt(0).toUpperCase() + row.status.slice(1)
          }
        );
      }
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Fees", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Fee Management",
        subtitle: "Track fee structures, collections and outstanding payments",
        breadcrumb: ["Admin", "Fees"]
      }
    ),
    summaryLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-grid mb-6", children: ["exp", "col", "out", "rate"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, k)) }) : summary ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-grid mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Total Expected",
          value: formatCurrency(summary.totalFeesDue),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-5 h-5" }),
          variant: "primary"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Total Collected",
          value: formatCurrency(summary.totalFeesCollected),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5" }),
          variant: "success"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Outstanding",
          value: formatCurrency(summary.totalPending),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5" }),
          variant: "warning"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Collection Rate",
          value: `${percentPaid}%`,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "w-5 h-5" }),
          variant: Number(percentPaid) >= 80 ? "success" : "danger",
          subtitle: `${Number(summary.paidCount)} paid · ${Number(summary.pendingCount)} pending`
        }
      )
    ] }) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: activeTab, onValueChange: setActiveTab, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4 flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "structures", "data-ocid": "tab-structures", children: "Fee Structures" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "payments", "data-ocid": "tab-payments", children: "Payments" })
        ] }),
        activeTab === "structures" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "add-fee-structure-btn",
            onClick: () => setShowFSModal(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "Add Fee Structure"
            ]
          }
        ),
        activeTab === "payments" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "record-payment-btn",
            onClick: () => setShowPayModal(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "Record Payment"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "structures", className: "mt-0", children: structuresLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, k)) }) : structures.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-8 h-8" }),
          title: "No fee structures defined",
          description: "Create fee structures for each class to start tracking payments.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setShowFSModal(true),
              "data-ocid": "empty-add-fs-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
                " Add Fee Structure"
              ]
            }
          )
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        DataTable,
        {
          columns: fsColumns,
          data: structures,
          loading: structuresLoading,
          rowKey: (row) => row.id.toString(),
          emptyMessage: "No fee structures found."
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "payments", className: "mt-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterClass, onValueChange: setFilterClass, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-40", "data-ocid": "pay-filter-class", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Classes" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Classes" }),
              classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString()))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterStatus, onValueChange: setFilterStatus, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", "data-ocid": "pay-filter-status", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Statuses" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Statuses" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "paid", children: "Paid" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "pending", children: "Pending" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "partial", children: "Partial" })
            ] })
          ] }),
          (filterClass !== "all" || filterStatus !== "all") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "clear-filters-btn",
              onClick: () => {
                setFilterClass("all");
                setFilterStatus("all");
              },
              className: "text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                " Clear filters"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground ml-auto", children: [
            filteredPayments.length,
            " record",
            filteredPayments.length !== 1 ? "s" : ""
          ] })
        ] }),
        paymentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: ["p1", "p2", "p3", "p4", "p5", "p6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, k)) }) : filteredPayments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-8 h-8" }),
            title: "No payments found",
            description: filterClass !== "all" || filterStatus !== "all" ? "Try adjusting your filters." : "Record the first payment to get started.",
            action: filterClass === "all" && filterStatus === "all" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => setShowPayModal(true),
                "data-ocid": "empty-record-pay-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
                  " Record Payment"
                ]
              }
            ) : void 0
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          DataTable,
          {
            columns: payColumns,
            data: filteredPayments,
            loading: paymentsLoading,
            rowKey: (row) => row.id.toString(),
            emptyMessage: "No payments match the current filters."
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FeeStructureModal,
      {
        open: showFSModal,
        onClose: () => setShowFSModal(false),
        classes
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RecordPaymentModal,
      {
        open: showPayModal,
        onClose: () => setShowPayModal(false),
        feeStructures: structures,
        classMap
      }
    )
  ] });
}
export {
  FeesPage as default
};
