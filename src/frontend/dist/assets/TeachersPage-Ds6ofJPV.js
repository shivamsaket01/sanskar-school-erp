import { b as useNavigate, r as reactExports, j as jsxRuntimeExports, c as ue } from "./index-BpChTRr_.js";
import { C as ConfirmDialog } from "./ConfirmDialog-DsjY5Ki5.js";
import { D as DataTable } from "./DataTable-DjuegXML.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { P as PageHeader, X } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { B as Button } from "./button-eIPhSb42.js";
import { L as Label, I as Input } from "./input-BN4D7qwx.js";
import { u as useTeachers, a as useDeleteTeacher, b as useCreateTeacher, c as useUpdateTeacher } from "./useTeachers-Bs3apsIT.js";
import { A as AdminLayout } from "./AdminLayout-69T7nZCs.js";
import { P as Plus } from "./plus-D5eHtDzP.js";
import { G as GraduationCap } from "./graduation-cap-A3BzamBV.js";
import { P as Pen } from "./pen-CigafD7_.js";
import { T as Trash2 } from "./trash-2-CJW42LPp.js";
import "./index-Db7EJzKE.js";
import "./search-BUntNAC5.js";
import "./chevron-left-BqlghVAa.js";
import "./chevron-right-BAD9r6Ha.js";
import "./index-CnEr-8Uk.js";
import "./index-CYntVpfN.js";
import "./book-open-C-LZNoAG.js";
import "./dollar-sign-Bt2s_zzZ.js";
const emptyForm = {
  name: "",
  employeeId: "",
  email: "",
  phone: "",
  qualification: "",
  subjects: ""
};
function TeacherFormModal({
  open,
  onClose,
  editTeacher
}) {
  const [form, setForm] = reactExports.useState(
    () => editTeacher ? {
      name: "",
      employeeId: editTeacher.employeeId,
      email: "",
      phone: editTeacher.phone,
      qualification: editTeacher.qualification,
      subjects: editTeacher.subjects.join(", ")
    } : emptyForm
  );
  const createTeacher = useCreateTeacher();
  const updateTeacher = useUpdateTeacher();
  const isLoading = createTeacher.isPending || updateTeacher.isPending;
  if (!open) return null;
  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const subjects = form.subjects.split(",").map((s) => s.trim()).filter(Boolean);
    try {
      if (editTeacher) {
        await updateTeacher.mutateAsync({
          id: editTeacher.id,
          req: {
            employeeId: form.employeeId || void 0,
            phone: form.phone || void 0,
            qualification: form.qualification || void 0,
            subjects: subjects.length ? subjects : void 0
          }
        });
        ue.success("Teacher updated successfully");
      } else {
        await createTeacher.mutateAsync({
          employeeId: form.employeeId,
          phone: form.phone,
          qualification: form.qualification,
          subjects,
          userId: form.email
        });
        ue.success("Teacher added successfully");
      }
      onClose();
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Something went wrong");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-xl w-full max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold text-foreground font-display", children: editTeacher ? "Edit Teacher" : "Add New Teacher" }),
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
      !editTeacher && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tf-name", children: "Full Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "tf-name",
              "data-ocid": "teacher-form-name",
              value: form.name,
              onChange: (e) => handleChange("name", e.target.value),
              placeholder: "e.g. Rajesh Kumar",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tf-email", children: "Email *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "tf-email",
              type: "email",
              "data-ocid": "teacher-form-email",
              value: form.email,
              onChange: (e) => handleChange("email", e.target.value),
              placeholder: "teacher@school.edu",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tf-emp-id", children: "Employee ID *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "tf-emp-id",
              "data-ocid": "teacher-form-employee-id",
              value: form.employeeId,
              onChange: (e) => handleChange("employeeId", e.target.value),
              placeholder: "e.g. EMP-001",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tf-phone", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "tf-phone",
              "data-ocid": "teacher-form-phone",
              value: form.phone,
              onChange: (e) => handleChange("phone", e.target.value),
              placeholder: "e.g. 9876543210"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tf-qualification", children: "Qualification" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "tf-qualification",
            "data-ocid": "teacher-form-qualification",
            value: form.qualification,
            onChange: (e) => handleChange("qualification", e.target.value),
            placeholder: "e.g. M.Sc. Mathematics"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tf-subjects", children: "Subjects (comma-separated)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "tf-subjects",
            "data-ocid": "teacher-form-subjects",
            value: form.subjects,
            onChange: (e) => handleChange("subjects", e.target.value),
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
            "data-ocid": "teacher-form-submit",
            disabled: isLoading,
            children: isLoading ? "Saving..." : editTeacher ? "Save Changes" : "Add Teacher"
          }
        )
      ] })
    ] })
  ] }) });
}
function TeachersPage() {
  const navigate = useNavigate();
  const { data: teachers = [], isLoading } = useTeachers();
  const deleteTeacher = useDeleteTeacher();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editTeacher, setEditTeacher] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const filtered = search ? teachers.filter(
    (t) => t.employeeId.toLowerCase().includes(search.toLowerCase()) || t.subjects.some(
      (s) => s.toLowerCase().includes(search.toLowerCase())
    ) || t.qualification.toLowerCase().includes(search.toLowerCase())
  ) : teachers;
  const columns = [
    { key: "employeeId", header: "Employee ID" },
    { key: "qualification", header: "Qualification" },
    { key: "phone", header: "Phone" },
    {
      key: "subjects",
      header: "Subjects",
      render: (val) => {
        const subjects = val;
        if (!subjects.length)
          return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" });
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
          subjects.slice(0, 3).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-primary/10 text-primary font-medium",
              children: s
            },
            s
          )),
          subjects.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "+",
            subjects.length - 3
          ] })
        ] });
      }
    },
    {
      key: "assignedClasses",
      header: "Classes",
      render: (val) => {
        const classes = val;
        return classes.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
          classes.length,
          " assigned"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "None" });
      }
    },
    {
      key: "isActive",
      header: "Status",
      render: (val) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatusBadge,
        {
          variant: val ? "active" : "inactive",
          label: val ? "Active" : "Inactive"
        }
      )
    },
    {
      key: "id",
      header: "Actions",
      render: (_val, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "edit-teacher-btn",
            "aria-label": "Edit teacher",
            onClick: (e) => {
              e.stopPropagation();
              setEditTeacher(row);
              setModalOpen(true);
            },
            className: "p-1.5 rounded-lg hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "delete-teacher-btn",
            "aria-label": "Delete teacher",
            onClick: (e) => {
              e.stopPropagation();
              setDeleteTarget(row.id);
            },
            className: "p-1.5 rounded-lg hover:bg-destructive/10 transition-smooth text-muted-foreground hover:text-destructive",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    }
  ];
  function openAdd() {
    setEditTeacher(null);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditTeacher(null);
  }
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteTeacher.mutateAsync(deleteTarget);
      ue.success("Teacher deleted");
    } catch {
      ue.error("Failed to delete teacher");
    } finally {
      setDeleteTarget(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Teachers", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Teachers",
        subtitle: "Manage faculty records and assignments",
        breadcrumb: ["Admin", "Teachers"],
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "add-teacher-btn",
            onClick: openAdd,
            className: "gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add Teacher"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          "data-ocid": "teachers-search",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          placeholder: "Search by ID, subject, qualification...",
          className: "w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
        }
      )
    ] }) }),
    !isLoading && teachers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-8 h-8" }),
        title: "No teachers yet",
        description: "Add faculty members to get started with class and subject assignments.",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: openAdd, className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add First Teacher"
        ] })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        columns,
        data: filtered,
        loading: isLoading,
        rowKey: (row) => row.id.toString(),
        onRowClick: (row) => navigate({ to: `/admin/teachers/${row.id}` }),
        emptyMessage: search ? `No teachers match "${search}".` : "No teachers found."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TeacherFormModal,
      {
        open: modalOpen,
        onClose: closeModal,
        editTeacher
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        title: "Delete Teacher",
        description: "This will permanently remove the teacher record and all associated data. This action cannot be undone.",
        confirmLabel: "Delete Teacher",
        variant: "destructive",
        loading: deleteTeacher.isPending,
        onConfirm: handleDelete
      }
    )
  ] });
}
export {
  TeachersPage as default
};
