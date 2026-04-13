import { r as reactExports, j as jsxRuntimeExports, e as cn, k as formatDate, l as RecipientType, c as ue } from "./index-BpChTRr_.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { b as useNoticesByRole, P as PageHeader, B as Bell, c as useCreateNotice } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { B as Button } from "./button-eIPhSb42.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BgyfoIIP.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { u as useClasses } from "./useClasses-i0ffol1S.js";
import { T as TeacherLayout } from "./TeacherLayout-7btIOtVz.js";
import { P as Plus } from "./plus-D5eHtDzP.js";
import "./index-Db7EJzKE.js";
import "./graduation-cap-A3BzamBV.js";
const RECIPIENT_OPTIONS = [
  { value: RecipientType.all, label: "All (Students & Teachers)" },
  { value: RecipientType.studentsOnly, label: "Students Only" },
  { value: RecipientType.teachersOnly, label: "Teachers Only" },
  { value: RecipientType.specificClass, label: "Specific Class" }
];
function recipientLabel(type) {
  const opt = RECIPIENT_OPTIONS.find((o) => o.value === type);
  return (opt == null ? void 0 : opt.label) ?? String(type);
}
function NoticeDetailModal({
  notice,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: notice.title }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: notice.isActive ? "active" : "inactive",
            label: notice.isActive ? "Active" : "Inactive"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20", children: recipientLabel(notice.recipientType) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "Published: ",
        formatDate(notice.publishDate)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 rounded-lg p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed whitespace-pre-wrap", children: notice.content }) })
    ] })
  ] }) });
}
function CreateNoticeForm({
  onClose,
  onSuccess
}) {
  const [title, setTitle] = reactExports.useState("");
  const [content, setContent] = reactExports.useState("");
  const [recipientType, setRecipientType] = reactExports.useState(
    RecipientType.all
  );
  const [targetClassId, setTargetClassId] = reactExports.useState(null);
  const { data: classes = [] } = useClasses();
  const createNotice = useCreateNotice();
  const showClassPicker = recipientType === RecipientType.specificClass;
  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      ue.error("Title and content are required");
      return;
    }
    if (showClassPicker && !targetClassId) {
      ue.error("Please select a class");
      return;
    }
    try {
      await createNotice.mutateAsync({
        title: title.trim(),
        content: content.trim(),
        recipientType,
        targetClassId: showClassPicker ? targetClassId ?? void 0 : void 0,
        targetSectionId: void 0
      });
      ue.success("Notice created successfully!");
      onSuccess();
    } catch {
      ue.error("Failed to create notice");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "notice-title",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
          children: "Title *"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "notice-title",
          type: "text",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          placeholder: "Enter notice title",
          "data-ocid": "notice-title-input",
          required: true,
          className: "w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "notice-content",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
          children: "Content *"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          id: "notice-content",
          value: content,
          onChange: (e) => setContent(e.target.value),
          placeholder: "Write notice content...",
          rows: 5,
          "data-ocid": "notice-content-input",
          required: true,
          className: "w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "notice-recipient",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
          children: "Recipients"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "notice-recipient",
          value: recipientType,
          onChange: (e) => {
            setRecipientType(e.target.value);
            setTargetClassId(null);
          },
          "data-ocid": "notice-recipient-select",
          className: "w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          children: RECIPIENT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
        }
      )
    ] }),
    showClassPicker && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "notice-class",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wide",
          children: "Target Class *"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "notice-class",
          value: (targetClassId == null ? void 0 : targetClassId.toString()) ?? "",
          onChange: (e) => setTargetClassId(e.target.value ? BigInt(e.target.value) : null),
          "data-ocid": "notice-class-select",
          className: "w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Class" }),
            classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: createNotice.isPending,
          "data-ocid": "submit-notice-btn",
          className: "flex-1 bg-primary text-primary-foreground",
          children: createNotice.isPending ? "Creating..." : "Create Notice"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "cancel-notice-btn",
          children: "Cancel"
        }
      )
    ] })
  ] });
}
function TeacherNoticesPage() {
  const { data: notices = [], isLoading } = useNoticesByRole();
  const [selectedNotice, setSelectedNotice] = reactExports.useState(null);
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const activeNotices = notices.filter((n) => n.isActive);
  const allNotices = notices;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(TeacherLayout, { pageTitle: "Notices", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Notices & Announcements",
        subtitle: "School announcements and your posted notices",
        breadcrumb: ["Teacher", "Notices"],
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowCreate(true),
            "data-ocid": "create-notice-btn",
            className: "bg-primary text-primary-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "Create Notice"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Total Notices" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground font-display mt-1", children: allNotices.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-accent/20 bg-accent/5 rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Active" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-accent font-display mt-1", children: activeNotices.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-muted rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Archived" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground font-display mt-1", children: allNotices.length - activeNotices.length })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, i)) }) : notices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-8 h-8" }),
        title: "No notices yet",
        description: "Create a notice to inform students and teachers",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowCreate(true),
            "data-ocid": "empty-create-notice-btn",
            className: "bg-primary text-primary-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "Create Notice"
            ]
          }
        )
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: notices.map((notice) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setSelectedNotice(notice),
        "data-ocid": "notice-card",
        className: cn(
          "w-full text-left bg-card border rounded-xl p-5 transition-smooth hover:shadow-md",
          notice.isActive ? "border-border" : "border-border/50 opacity-70"
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                  notice.isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                ),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4.5 h-4.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: notice.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2", children: notice.content }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(notice.publishDate) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: recipientLabel(notice.recipientType) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatusBadge,
            {
              variant: notice.isActive ? "active" : "inactive",
              label: notice.isActive ? "Active" : "Archived",
              className: "shrink-0"
            }
          )
        ] })
      },
      notice.id.toString()
    )) }),
    selectedNotice && /* @__PURE__ */ jsxRuntimeExports.jsx(
      NoticeDetailModal,
      {
        notice: selectedNotice,
        onClose: () => setSelectedNotice(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: showCreate,
        onOpenChange: (open) => !open && setShowCreate(false),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Create Notice" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CreateNoticeForm,
            {
              onClose: () => setShowCreate(false),
              onSuccess: () => setShowCreate(false)
            }
          )
        ] })
      }
    )
  ] });
}
export {
  TeacherNoticesPage as default
};
