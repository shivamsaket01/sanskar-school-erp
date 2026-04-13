import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, c as ue, k as formatDate, l as RecipientType } from "./index-BpChTRr_.js";
import { B as Button } from "./button-eIPhSb42.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BgyfoIIP.js";
import { L as Label, I as Input } from "./input-BN4D7qwx.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-znte_FgA.js";
import { T as Textarea } from "./textarea-ByNzfboI.js";
import { C as ConfirmDialog } from "./ConfirmDialog-DsjY5Ki5.js";
import { E as EmptyState } from "./EmptyState-e2wUDE4W.js";
import { i as useNotices, j as useDeleteNotice, P as PageHeader, B as Bell, c as useCreateNotice } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { A as AdminLayout } from "./AdminLayout-69T7nZCs.js";
import { P as Plus } from "./plus-D5eHtDzP.js";
import { T as Trash2 } from "./trash-2-CJW42LPp.js";
import { U as Users } from "./index-CYntVpfN.js";
import "./index-Db7EJzKE.js";
import "./index-CnEr-8Uk.js";
import "./graduation-cap-A3BzamBV.js";
import "./book-open-C-LZNoAG.js";
import "./dollar-sign-Bt2s_zzZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
const RECIPIENT_OPTIONS = [
  { value: RecipientType.all, label: "All (Students & Teachers)" },
  { value: RecipientType.teachersOnly, label: "Teachers Only" },
  { value: RecipientType.studentsOnly, label: "Students Only" },
  { value: RecipientType.specificClass, label: "Specific Class" },
  { value: RecipientType.specificSection, label: "Specific Section" }
];
function recipientLabel(rt) {
  var _a;
  return ((_a = RECIPIENT_OPTIONS.find((o) => o.value === rt)) == null ? void 0 : _a.label) ?? String(rt);
}
function recipientBadgeVariant(rt) {
  if (rt === RecipientType.all) return "info";
  if (rt === RecipientType.teachersOnly) return "teacher";
  if (rt === RecipientType.studentsOnly) return "student";
  return "default";
}
const EMPTY_FORM = {
  title: "",
  content: "",
  recipientType: RecipientType.all
};
function CreateNoticeModal({ open, onClose }) {
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const { mutateAsync: createNotice, isPending } = useCreateNotice();
  function handleClose() {
    setForm(EMPTY_FORM);
    onClose();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      ue.error("Title and content are required.");
      return;
    }
    try {
      const req = {
        title: form.title.trim(),
        content: form.content.trim(),
        recipientType: form.recipientType
      };
      await createNotice(req);
      ue.success("Notice published successfully.");
      handleClose();
    } catch {
      ue.error("Failed to publish notice. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg", children: "New Notice" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notice-title", children: "Title *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "notice-title",
            "data-ocid": "notice-title-input",
            placeholder: "e.g. Annual Sports Day 2025–26",
            value: form.title,
            onChange: (e) => setForm((prev) => ({ ...prev, title: e.target.value })),
            maxLength: 200,
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notice-content", children: "Content *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "notice-content",
            "data-ocid": "notice-content-input",
            placeholder: "Write the full notice text here…",
            value: form.content,
            onChange: (e) => setForm((prev) => ({ ...prev, content: e.target.value })),
            rows: 5,
            required: true,
            className: "resize-none"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notice-recipient", children: "Recipient Type *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.recipientType,
            onValueChange: (v) => setForm((prev) => ({
              ...prev,
              recipientType: v
            })),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "notice-recipient",
                  "data-ocid": "notice-recipient-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select recipients" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: RECIPIENT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: handleClose,
            disabled: isPending,
            "data-ocid": "notice-cancel-btn",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "notice-submit-btn",
            children: isPending ? "Publishing…" : "Publish Notice"
          }
        )
      ] })
    ] })
  ] }) });
}
function NoticeDetailModal({
  notice,
  onClose,
  onDelete
}) {
  if (!notice) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!notice, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg leading-snug pr-8", children: notice.title }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
          formatDate(notice.publishDate)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatusBadge,
            {
              variant: recipientBadgeVariant(notice.recipientType),
              label: recipientLabel(notice.recipientType)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: notice.isActive ? "active" : "inactive",
            label: notice.isActive ? "Active" : "Inactive"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-muted/40 border border-border p-4 text-sm text-foreground leading-relaxed whitespace-pre-wrap", children: notice.content })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2 flex-row justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "destructive",
          size: "sm",
          "data-ocid": "notice-delete-btn",
          onClick: () => {
            onDelete(notice.id);
            onClose();
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 mr-1.5" }),
            "Delete"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          onClick: onClose,
          "data-ocid": "notice-detail-close-btn",
          children: "Close"
        }
      )
    ] })
  ] }) });
}
function NoticeRow({ notice, onView, onDelete }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": "notice-row",
      className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-sm font-medium text-foreground text-left hover:text-primary transition-colors line-clamp-1",
              onClick: () => onView(notice),
              "data-ocid": "notice-title-link",
              children: notice.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-1", children: notice.content })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: recipientBadgeVariant(notice.recipientType),
            label: recipientLabel(notice.recipientType)
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground whitespace-nowrap", children: formatDate(notice.publishDate) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: notice.isActive ? "active" : "inactive",
            label: notice.isActive ? "Active" : "Inactive"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "View notice",
              "data-ocid": "notice-view-btn",
              onClick: () => onView(notice),
              className: "p-1.5 rounded hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Delete notice",
              "data-ocid": "notice-delete-row-btn",
              onClick: () => onDelete(notice.id),
              className: "p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }) })
      ]
    }
  );
}
function NoticesPage() {
  const { data: notices = [], isLoading } = useNotices();
  const { mutateAsync: deleteNotice, isPending: isDeleting } = useDeleteNotice();
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [detailNotice, setDetailNotice] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  async function handleDelete() {
    if (deleteTarget == null) return;
    try {
      await deleteNotice(deleteTarget);
      ue.success("Notice deleted.");
    } catch {
      ue.error("Failed to delete notice.");
    } finally {
      setDeleteTarget(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { pageTitle: "Notices", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Notices & Announcements",
        subtitle: "Create and manage school notices for students and staff",
        breadcrumb: ["Admin", "Notices"],
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            "data-ocid": "add-notice-btn",
            onClick: () => setCreateOpen(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "New Notice"
            ]
          }
        )
      }
    ),
    !isLoading && notices.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: notices.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Total notices" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: notices.filter((n) => n.isActive).length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Active" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: notices.filter((n) => !n.isActive).length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Inactive" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" }) }) : notices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-8 h-8" }),
        title: "No notices published yet",
        description: "Create your first notice to share announcements with students and teachers.",
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            "data-ocid": "empty-add-notice-btn",
            onClick: () => setCreateOpen(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "Create First Notice"
            ]
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Notice" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Recipients" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Posted Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Actions" }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: notices.map((notice) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        NoticeRow,
        {
          notice,
          onView: setDetailNotice,
          onDelete: setDeleteTarget
        },
        notice.id.toString()
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CreateNoticeModal,
      {
        open: createOpen,
        onClose: () => setCreateOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      NoticeDetailModal,
      {
        notice: detailNotice,
        onClose: () => setDetailNotice(null),
        onDelete: setDeleteTarget
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        title: "Delete Notice",
        description: "This notice will be permanently removed and cannot be recovered. Continue?",
        confirmLabel: "Delete",
        onConfirm: handleDelete,
        loading: isDeleting,
        variant: "destructive"
      }
    )
  ] });
}
export {
  NoticesPage as default
};
