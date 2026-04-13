import { r as reactExports, j as jsxRuntimeExports, c as ue } from "./index-BpChTRr_.js";
import { C as ConfirmDialog } from "./ConfirmDialog-DsjY5Ki5.js";
import { D as DataTable } from "./DataTable-DjuegXML.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { P as PageHeader } from "./useNotices-BpxGyKHj.js";
import { B as Button } from "./button-eIPhSb42.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BgyfoIIP.js";
import { L as Label, I as Input } from "./input-BN4D7qwx.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-znte_FgA.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Wk0iT45z.js";
import { u as useClasses, a as useDeleteClass, b as useSections, c as useDeleteSection, d as useCreateClass, e as useUpdateClass, f as useCreateSection, g as useUpdateSection } from "./useClasses-i0ffol1S.js";
import { A as AdminLayout } from "./AdminLayout-69T7nZCs.js";
import { P as Plus } from "./plus-D5eHtDzP.js";
import { B as BookOpen } from "./book-open-C-LZNoAG.js";
import { G as GraduationCap } from "./graduation-cap-A3BzamBV.js";
import { P as Pencil } from "./pencil-S8x5Qq5v.js";
import { T as Trash2 } from "./trash-2-CJW42LPp.js";
import "./index-Db7EJzKE.js";
import "./search-BUntNAC5.js";
import "./chevron-left-BqlghVAa.js";
import "./chevron-right-BAD9r6Ha.js";
import "./index-CnEr-8Uk.js";
import "./index-CYntVpfN.js";
import "./dollar-sign-Bt2s_zzZ.js";
function ClassFormModal({
  open,
  onOpenChange,
  editing,
  onClose
}) {
  const [name, setName] = reactExports.useState((editing == null ? void 0 : editing.name) ?? "");
  const [desc, setDesc] = reactExports.useState((editing == null ? void 0 : editing.description) ?? "");
  const createMutation = useCreateClass();
  const updateMutation = useUpdateClass();
  const loading = createMutation.isPending || updateMutation.isPending;
  const isEdit = !!editing;
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      if (isEdit && editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          req: { name: name.trim(), description: desc.trim() }
        });
        ue.success("Class updated successfully");
      } else {
        await createMutation.mutateAsync({
          name: name.trim(),
          description: desc.trim()
        });
        ue.success("Class created successfully");
      }
      setName("");
      setDesc("");
      onClose();
    } catch {
      ue.error("Failed to save class");
    }
  }
  function handleOpenChange(v) {
    if (!v) {
      setName("");
      setDesc("");
    }
    onOpenChange(v);
  }
  reactExports.useState(() => {
    setName((editing == null ? void 0 : editing.name) ?? "");
    setDesc((editing == null ? void 0 : editing.description) ?? "");
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: isEdit ? "Edit Class" : "Add Class" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "class-name", children: [
          "Class Name ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "class-name",
            "data-ocid": "class-name-input",
            placeholder: "e.g. Grade 10",
            value: name,
            onChange: (e) => setName(e.target.value),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "class-desc", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "class-desc",
            "data-ocid": "class-desc-input",
            placeholder: "Optional description",
            value: desc,
            onChange: (e) => setDesc(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            disabled: loading,
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "class-form-submit",
            disabled: loading || !name.trim(),
            children: loading ? "Saving..." : isEdit ? "Save Changes" : "Add Class"
          }
        )
      ] })
    ] })
  ] }) });
}
function SectionFormModal({
  open,
  onOpenChange,
  editing,
  classes,
  defaultClassId,
  onClose
}) {
  const [name, setName] = reactExports.useState((editing == null ? void 0 : editing.name) ?? "");
  const [classId, setClassId] = reactExports.useState(
    (editing == null ? void 0 : editing.classId.toString()) ?? (defaultClassId == null ? void 0 : defaultClassId.toString()) ?? ""
  );
  const [capacity, setCapacity] = reactExports.useState(
    editing ? Number(editing.capacity) : 40
  );
  const createMutation = useCreateSection();
  const updateMutation = useUpdateSection();
  const loading = createMutation.isPending || updateMutation.isPending;
  const isEdit = !!editing;
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !classId) return;
    try {
      if (isEdit && editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          req: { name: name.trim(), capacity: BigInt(capacity) }
        });
        ue.success("Section updated successfully");
      } else {
        await createMutation.mutateAsync({
          name: name.trim(),
          classId: BigInt(classId),
          capacity: BigInt(capacity)
        });
        ue.success("Section created successfully");
      }
      setName("");
      setCapacity(40);
      onClose();
    } catch {
      ue.error("Failed to save section");
    }
  }
  function handleOpenChange(v) {
    if (!v) {
      setName("");
      setCapacity(40);
    }
    onOpenChange(v);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: isEdit ? "Edit Section" : "Add Section" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "section-name", children: [
          "Section Name ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "section-name",
            "data-ocid": "section-name-input",
            placeholder: "e.g. A",
            value: name,
            onChange: (e) => setName(e.target.value),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "section-class", children: [
          "Class ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: classId,
            onValueChange: setClassId,
            disabled: isEdit,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "section-class",
                  "data-ocid": "section-class-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select class" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id.toString())) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "section-capacity", children: [
          "Capacity ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "section-capacity",
            "data-ocid": "section-capacity-input",
            type: "number",
            min: 1,
            max: 200,
            value: capacity,
            onChange: (e) => setCapacity(Number(e.target.value)),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            disabled: loading,
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "section-form-submit",
            disabled: loading || !name.trim() || !classId,
            children: loading ? "Saving..." : isEdit ? "Save Changes" : "Add Section"
          }
        )
      ] })
    ] })
  ] }) });
}
function TableSkeleton({
  rows = 5,
  cols = 4
}) {
  const colKeys = ["a", "b", "c", "d", "e"].slice(0, cols);
  const rowKeys = ["r1", "r2", "r3", "r4", "r5", "r6", "r7"].slice(0, rows);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden bg-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-muted/40 px-4 py-3 flex gap-6", children: colKeys.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }, k)) }),
    rowKeys.map((rk) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "px-4 py-3 border-b border-border last:border-0 flex gap-6",
        children: colKeys.map((ck) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }, ck))
      },
      rk
    ))
  ] });
}
function ClassesTab() {
  const { data: classes = [], isLoading } = useClasses();
  const deleteClass = useDeleteClass();
  const [classForm, setClassForm] = reactExports.useState(false);
  const [editingClass, setEditingClass] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const { data: allSections = [] } = useSections();
  function sectionCount(classId) {
    return allSections.filter((s) => s.classId === classId).length;
  }
  const columns = [
    { key: "name", header: "Class Name" },
    {
      key: "description",
      header: "Description",
      render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: String(v || "—") })
    },
    {
      key: "id",
      header: "Sections",
      align: "center",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: sectionCount(row.id) })
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-end gap-1",
          onClick: (e) => e.stopPropagation(),
          onKeyDown: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                "data-ocid": "edit-class-btn",
                onClick: () => {
                  setEditingClass(row);
                  setClassForm(true);
                },
                "aria-label": "Edit class",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                "data-ocid": "delete-class-btn",
                className: "text-destructive hover:text-destructive hover:bg-destructive/10",
                onClick: () => setDeleteTarget(row),
                "aria-label": "Delete class",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ]
        }
      )
    }
  ];
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, { cols: 4 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    classes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8" }),
        title: "No classes yet",
        description: "Add your first class to get started with class management.",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "empty-add-class-btn",
            onClick: () => {
              setEditingClass(null);
              setClassForm(true);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              "Add Class"
            ]
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        columns,
        data: classes,
        rowKey: (row) => row.id.toString(),
        emptyMessage: "No classes found."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ClassFormModal,
      {
        open: classForm,
        onOpenChange: (v) => {
          setClassForm(v);
          if (!v) setEditingClass(null);
        },
        editing: editingClass,
        onClose: () => {
          setClassForm(false);
          setEditingClass(null);
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (v) => {
          if (!v) setDeleteTarget(null);
        },
        title: "Delete Class",
        description: `Are you sure you want to delete "${deleteTarget == null ? void 0 : deleteTarget.name}"? All associated sections will also be affected.`,
        confirmLabel: "Delete",
        loading: deleteClass.isPending,
        onConfirm: async () => {
          if (!deleteTarget) return;
          try {
            await deleteClass.mutateAsync(deleteTarget.id);
            ue.success("Class deleted");
          } catch {
            ue.error("Failed to delete class");
          } finally {
            setDeleteTarget(null);
          }
        }
      }
    )
  ] });
}
function SectionsTab() {
  const { data: classes = [] } = useClasses();
  const [filterClassId, setFilterClassId] = reactExports.useState(
    void 0
  );
  const { data: sections = [], isLoading } = useSections(filterClassId);
  const deleteSection = useDeleteSection();
  const [sectionForm, setSectionForm] = reactExports.useState(false);
  const [editingSection, setEditingSection] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  function getClassName(classId) {
    var _a;
    return ((_a = classes.find((c) => c.id === classId)) == null ? void 0 : _a.name) ?? String(classId);
  }
  const columns = [
    { key: "name", header: "Section Name" },
    {
      key: "classId",
      header: "Class",
      render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: getClassName(v) })
    },
    {
      key: "capacity",
      header: "Capacity",
      align: "center",
      render: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: String(v) })
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (_, row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-end gap-1",
          onClick: (e) => e.stopPropagation(),
          onKeyDown: (e) => e.stopPropagation(),
          children: [
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                "data-ocid": "edit-section-btn",
                onClick: () => {
                  setEditingSection(row);
                  setSectionForm(true);
                },
                "aria-label": "Edit section",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                "data-ocid": "delete-section-btn",
                className: "text-destructive hover:text-destructive hover:bg-destructive/10",
                onClick: () => setDeleteTarget(row),
                "aria-label": "Delete section",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ]
        }
      )
    }
  ];
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, { cols: 4 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-3 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        "data-ocid": "filter-class-select",
        value: (filterClassId == null ? void 0 : filterClassId.toString()) ?? "",
        onChange: (e) => setFilterClassId(
          e.target.value ? BigInt(e.target.value) : void 0
        ),
        className: "border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground min-w-[160px]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Classes" }),
          classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
        ]
      }
    ) }),
    sections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-8 h-8" }),
        title: "No sections yet",
        description: filterClassId ? "No sections found for the selected class." : "Add sections to your classes to organize students.",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "empty-add-section-btn",
            onClick: () => {
              setEditingSection(null);
              setSectionForm(true);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              "Add Section"
            ]
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        columns,
        data: sections,
        rowKey: (row) => row.id.toString(),
        emptyMessage: "No sections found."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionFormModal,
      {
        open: sectionForm,
        onOpenChange: (v) => {
          setSectionForm(v);
          if (!v) setEditingSection(null);
        },
        editing: editingSection,
        classes,
        defaultClassId: filterClassId,
        onClose: () => {
          setSectionForm(false);
          setEditingSection(null);
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (v) => {
          if (!v) setDeleteTarget(null);
        },
        title: "Delete Section",
        description: `Are you sure you want to delete section "${deleteTarget == null ? void 0 : deleteTarget.name}"? This action cannot be undone.`,
        confirmLabel: "Delete",
        loading: deleteSection.isPending,
        onConfirm: async () => {
          if (!deleteTarget) return;
          try {
            await deleteSection.mutateAsync(deleteTarget.id);
            ue.success("Section deleted");
          } catch {
            ue.error("Failed to delete section");
          } finally {
            setDeleteTarget(null);
          }
        }
      }
    )
  ] });
}
function ClassesPage() {
  const [tab, setTab] = reactExports.useState("classes");
  const [classForm, setClassForm] = reactExports.useState(false);
  const [sectionForm, setSectionForm] = reactExports.useState(false);
  const { data: classes = [] } = useClasses();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Classes & Sections", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Classes & Sections",
        subtitle: "Manage class structure and section assignments",
        breadcrumb: ["Admin", "Classes"],
        action: tab === "classes" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "add-class-btn",
            onClick: () => setClassForm(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              "Add Class"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "add-section-btn",
            onClick: () => setSectionForm(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              "Add Section"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: tab, onValueChange: setTab, className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "classes", "data-ocid": "tab-classes", children: "Classes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "sections", "data-ocid": "tab-sections", children: "Sections" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "classes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClassesTab, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "sections", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionsTab, {}) })
    ] }),
    tab === "classes" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ClassFormModal,
      {
        open: classForm,
        onOpenChange: setClassForm,
        editing: null,
        onClose: () => setClassForm(false)
      }
    ),
    tab === "sections" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionFormModal,
      {
        open: sectionForm,
        onOpenChange: setSectionForm,
        editing: null,
        classes,
        onClose: () => setSectionForm(false)
      }
    )
  ] });
}
export {
  ClassesPage as default
};
