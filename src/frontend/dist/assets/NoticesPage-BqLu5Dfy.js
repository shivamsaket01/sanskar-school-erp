import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, e as cn, k as formatDate } from "./index-BpChTRr_.js";
import { b as useNoticesByRole, e as useUnreadCount, h as useMarkNoticeRead, P as PageHeader, B as Bell, X } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { S as StudentLayout } from "./StudentLayout-BYpUkVb4.js";
import { C as ChevronRight } from "./chevron-right-BAD9r6Ha.js";
import "./graduation-cap-A3BzamBV.js";
import "./dollar-sign-Bt2s_zzZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
      key: "178tsu"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
];
const BellOff = createLucideIcon("bell-off", __iconNode);
function NoticeDetail({ notice, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 m-0 p-4 max-w-none w-full h-full bg-transparent flex items-center justify-center border-0 outline-none",
      "aria-labelledby": "notice-detail-title",
      onClose,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-foreground/30",
            onClick: onClose,
            onKeyDown: (e) => {
              if (e.key === "Escape") onClose();
            },
            role: "presentation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 px-5 py-4 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  id: "notice-detail-title",
                  className: "font-bold text-foreground font-display leading-tight",
                  children: notice.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                "Posted on ",
                formatDate(notice.publishDate)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0",
                "aria-label": "Close notice",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusBadge,
                {
                  variant: notice.isActive ? "active" : "inactive",
                  label: notice.isActive ? "Active" : "Expired"
                }
              ),
              notice.targetClassId && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "info", label: "Class Specific" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed whitespace-pre-wrap", children: notice.content })
          ] })
        ] })
      ]
    }
  );
}
function NoticeCard({
  notice,
  isUnread,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": `notice-card-${notice.id}`,
      onClick,
      className: cn(
        "w-full text-left rounded-xl border p-4 transition-smooth group flex items-start gap-3",
        isUnread ? "bg-primary/5 border-primary/30 hover:border-primary/50 hover:bg-primary/8" : "bg-card border-border hover:border-border hover:bg-muted/20"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
              isUnread ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            isUnread && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "font-medium text-sm truncate",
                  isUnread ? "text-foreground" : "text-foreground"
                ),
                children: notice.title
              }
            ),
            !notice.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatusBadge,
              {
                variant: "inactive",
                label: "Expired",
                className: "shrink-0"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: notice.content }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-2", children: formatDate(notice.publishDate) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 mt-1" })
      ]
    }
  );
}
function StudentNoticesPage() {
  const { data: notices = [], isLoading } = useNoticesByRole();
  const { data: rawUnread } = useUnreadCount();
  const markReadMutation = useMarkNoticeRead();
  const [selected, setSelected] = reactExports.useState(null);
  const [filter, setFilter] = reactExports.useState("all");
  const [readInSession, setReadInSession] = reactExports.useState(/* @__PURE__ */ new Set());
  const unreadCount = Number(rawUnread ?? 0n);
  function handleOpen(notice) {
    setSelected(notice);
    if (!readInSession.has(notice.id.toString())) {
      markReadMutation.mutate(notice.id);
      setReadInSession((prev) => /* @__PURE__ */ new Set([...prev, notice.id.toString()]));
    }
  }
  function handleClose() {
    setSelected(null);
  }
  const filtered = notices.filter((n) => {
    if (filter === "unread") return !readInSession.has(n.id.toString());
    if (filter === "active") return n.isActive;
    return true;
  });
  const sortedNotices = [...filtered].sort(
    (a, b) => Number(b.publishDate) - Number(a.publishDate)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { pageTitle: "Notices", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Notices",
        subtitle: "School announcements and updates",
        breadcrumb: ["Student", "Notices"]
      }
    ),
    unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "unread-banner",
        className: "mb-5 flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl p-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground flex-1", children: [
            "You have",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-primary", children: [
              unreadCount,
              " unread notice",
              unreadCount !== 1 ? "s" : ""
            ] }),
            ". Click a notice to mark it as read."
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-5", "data-ocid": "notice-filters", children: ["all", "unread", "active"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `filter-${f}`,
        onClick: () => setFilter(f),
        className: cn(
          "px-4 py-1.5 rounded-lg text-xs font-medium border transition-colors capitalize",
          filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
        ),
        children: f === "unread" ? `Unread (${unreadCount})` : f === "all" ? `All (${notices.length})` : "Active"
      },
      f
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["nl1", "nl2", "nl3", "nl4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) }) : sortedNotices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "notices-empty",
        className: "flex flex-col items-center justify-center h-48 bg-card border border-border rounded-xl text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { className: "w-10 h-10 text-muted-foreground/40 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: filter === "unread" ? "No unread notices" : "No notices" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: filter === "unread" ? "You've read all notices. " : "School announcements will appear here." }),
          filter !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setFilter("all"),
              className: "mt-3 text-xs text-primary hover:underline",
              children: "Show all notices"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: sortedNotices.map((notice) => {
      const isUnread = !readInSession.has(notice.id.toString());
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        NoticeCard,
        {
          notice,
          isUnread,
          onClick: () => handleOpen(notice)
        },
        notice.id.toString()
      );
    }) }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(NoticeDetail, { notice: selected, onClose: handleClose })
  ] });
}
export {
  StudentNoticesPage as default
};
