import { d as createLucideIcon, p as useParams, b as useNavigate, r as reactExports, j as jsxRuntimeExports, q as PageLoader, k as formatDate, c as ue, L as LoaderCircle } from "./index-BpChTRr_.js";
import { C as ConfirmDialog } from "./ConfirmDialog-DsjY5Ki5.js";
import { P as PageHeader, X } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { B as Button } from "./button-eIPhSb42.js";
import { L as Label, I as Input } from "./input-BN4D7qwx.js";
import { u as useClasses } from "./useClasses-i0ffol1S.js";
import { d as useTeacher, a as useDeleteTeacher, e as useAssignTeacherToClass, c as useUpdateTeacher } from "./useTeachers-Bs3apsIT.js";
import { A as AdminLayout } from "./AdminLayout-69T7nZCs.js";
import { P as Pen } from "./pen-CigafD7_.js";
import { T as Trash2 } from "./trash-2-CJW42LPp.js";
import { G as GraduationCap } from "./graduation-cap-A3BzamBV.js";
import { B as BookOpen } from "./book-open-C-LZNoAG.js";
import "./index-Db7EJzKE.js";
import "./index-CnEr-8Uk.js";
import "./index-CYntVpfN.js";
import "./dollar-sign-Bt2s_zzZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode);
function DetailField({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: value || "—" })
  ] });
}
function EditModal({ teacherId, defaults, onClose }) {
  const [form, setForm] = reactExports.useState(defaults);
  const updateTeacher = useUpdateTeacher();
  async function handleSubmit(e) {
    e.preventDefault();
    const subjects = form.subjects.split(",").map((s) => s.trim()).filter(Boolean);
    try {
      await updateTeacher.mutateAsync({
        id: teacherId,
        req: {
          employeeId: form.employeeId || void 0,
          phone: form.phone || void 0,
          qualification: form.qualification || void 0,
          subjects: subjects.length ? subjects : void 0
        }
      });
      ue.success("Teacher updated");
      onClose();
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Update failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-xl w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold text-foreground font-display", children: "Edit Teacher" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          "aria-label": "Close dialog",
          className: "p-1.5 rounded-lg hover:bg-muted transition-smooth",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-muted-foreground" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ed-emp-id", children: "Employee ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ed-emp-id",
              "data-ocid": "edit-employee-id",
              value: form.employeeId,
              onChange: (e) => setForm((f) => ({ ...f, employeeId: e.target.value }))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ed-phone", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ed-phone",
              "data-ocid": "edit-phone",
              value: form.phone,
              onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value }))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ed-qualification", children: "Qualification" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ed-qualification",
            "data-ocid": "edit-qualification",
            value: form.qualification,
            onChange: (e) => setForm((f) => ({ ...f, qualification: e.target.value }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ed-subjects", children: "Subjects (comma-separated)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ed-subjects",
            "data-ocid": "edit-subjects",
            value: form.subjects,
            onChange: (e) => setForm((f) => ({ ...f, subjects: e.target.value })),
            placeholder: "e.g. Mathematics, Physics"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "edit-submit",
            disabled: updateTeacher.isPending,
            children: updateTeacher.isPending ? "Saving..." : "Save Changes"
          }
        )
      ] })
    ] })
  ] }) });
}
function ClassAssignmentSection({
  teacherId,
  assignedClassIds,
  allClasses
}) {
  const assignMutation = useAssignTeacherToClass();
  const assignedSet = new Set(assignedClassIds.map((id) => id.toString()));
  async function handleToggle(classId) {
    try {
      await assignMutation.mutateAsync({ teacherId, classId });
      ue.success("Class assignment updated");
    } catch {
      ue.error("Failed to update assignment");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Assigned Classes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
        assignedClassIds.length,
        " of ",
        allClasses.length,
        " classes"
      ] })
    ] }),
    allClasses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No classes available to assign." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
        "data-ocid": "class-assignment-grid",
        children: allClasses.map((cls) => {
          const isAssigned = assignedSet.has(cls.id.toString());
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `class-assign-${cls.id}`,
              disabled: assignMutation.isPending,
              onClick: () => handleToggle(cls.id),
              className: isAssigned ? "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border-2 border-primary bg-primary/10 text-primary transition-smooth" : "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border border-border bg-background text-foreground hover:border-primary/50 transition-smooth",
              children: [
                assignMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: isAssigned ? "w-3 h-3 rounded-full bg-primary shrink-0" : "w-3 h-3 rounded-full border-2 border-muted-foreground shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: cls.name })
              ]
            },
            cls.id.toString()
          );
        })
      }
    )
  ] });
}
function SubjectAssignmentSection({ currentSubjects }) {
  const commonSubjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Hindi",
    "History",
    "Geography",
    "Civics",
    "Computer Science",
    "Economics",
    "Physical Education"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Subjects" })
    ] }),
    currentSubjects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No subjects assigned yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-3", "data-ocid": "subject-tags", children: currentSubjects.map((subject) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "inline-flex items-center px-2.5 py-1 rounded-lg text-sm font-medium bg-primary/10 text-primary border border-primary/20",
        children: subject
      },
      subject
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: "Use the Edit button above to update subject assignments." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-2", children: "Common subjects:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: commonSubjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground",
          children: s
        },
        s
      )) })
    ] })
  ] });
}
function TeacherDetailPage() {
  const { id } = useParams({ from: "/admin/teachers/$id" });
  const navigate = useNavigate();
  const teacherId = id ? BigInt(id) : null;
  const { data: teacher, isLoading } = useTeacher(teacherId);
  const { data: allClasses = [] } = useClasses();
  const deleteTeacher = useDeleteTeacher();
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const [confirmDelete, setConfirmDelete] = reactExports.useState(false);
  async function handleDelete() {
    if (!teacher) return;
    try {
      await deleteTeacher.mutateAsync(teacher.id);
      ue.success("Teacher deleted");
      navigate({ to: "/admin/teachers" });
    } catch {
      ue.error("Failed to delete teacher");
    } finally {
      setConfirmDelete(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Teacher Profile", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Teacher Profile",
        subtitle: "View and manage teacher details",
        breadcrumb: ["Admin", "Teachers", "Profile"],
        action: teacher && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              "data-ocid": "edit-teacher-detail-btn",
              onClick: () => setEditOpen(true),
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" }),
                "Edit"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "destructive",
              "data-ocid": "delete-teacher-detail-btn",
              onClick: () => setConfirmDelete(true),
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                "Delete"
              ]
            }
          )
        ] })
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {}) : !teacher ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "teacher-not-found",
        className: "flex flex-col items-center justify-center gap-3 py-16 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-12 h-12 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Teacher not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This teacher record may have been deleted." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/admin/teachers" }),
              children: "Back to Teachers"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl overflow-hidden",
          "data-ocid": "teacher-profile-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-7 h-7 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Employee" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground font-display", children: teacher.employeeId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatusBadge,
                    {
                      variant: teacher.isActive ? "active" : "inactive",
                      label: teacher.isActive ? "Active" : "Inactive"
                    }
                  ) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DetailField, { label: "Employee ID", value: teacher.employeeId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DetailField, { label: "Phone", value: teacher.phone }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DetailField,
                  {
                    label: "Qualification",
                    value: teacher.qualification
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DetailField,
                  {
                    label: "Joining Date",
                    value: formatDate(teacher.joiningDate)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DetailField,
                  {
                    label: "Classes Assigned",
                    value: `${teacher.assignedClasses.length} class${teacher.assignedClasses.length !== 1 ? "es" : ""}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DetailField,
                  {
                    label: "Subjects",
                    value: teacher.subjects.length ? teacher.subjects.join(", ") : "None"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ClassAssignmentSection,
        {
          teacherId: teacher.id,
          assignedClassIds: teacher.assignedClasses,
          allClasses
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SubjectAssignmentSection,
        {
          teacherId: teacher.id,
          currentSubjects: teacher.subjects
        }
      )
    ] }),
    editOpen && teacher && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditModal,
      {
        teacherId: teacher.id,
        defaults: {
          employeeId: teacher.employeeId,
          phone: teacher.phone,
          qualification: teacher.qualification,
          subjects: teacher.subjects.join(", ")
        },
        onClose: () => setEditOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        open: confirmDelete,
        onOpenChange: (open) => !open && setConfirmDelete(false),
        title: "Delete Teacher",
        description: "This will permanently remove this teacher and all associated data. This action cannot be undone.",
        confirmLabel: "Delete Teacher",
        variant: "destructive",
        loading: deleteTeacher.isPending,
        onConfirm: handleDelete
      }
    )
  ] });
}
export {
  TeacherDetailPage as default
};
