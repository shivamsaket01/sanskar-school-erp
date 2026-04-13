import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, e as cn, u as useInternetIdentity, t as getInitials, v as useRouterState, n as Link } from "./index-BpChTRr_.js";
import { L as LayoutDashboard, C as CalendarCheck, B as Bell, X, M as Menu, d as useUserProfile, e as useUnreadCount, f as ChevronDown, g as LogOut } from "./useNotices-BpxGyKHj.js";
import { G as GraduationCap } from "./graduation-cap-A3BzamBV.js";
import { U as Users } from "./index-CYntVpfN.js";
import { B as BookOpen } from "./book-open-C-LZNoAG.js";
import { D as DollarSign } from "./dollar-sign-Bt2s_zzZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Students", href: "/admin/students", icon: GraduationCap },
  { label: "Teachers", href: "/admin/teachers", icon: Users },
  { label: "Classes", href: "/admin/classes", icon: BookOpen },
  { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
  { label: "Exams", href: "/admin/exams", icon: FileText },
  { label: "Fees", href: "/admin/fees", icon: DollarSign },
  { label: "Notices", href: "/admin/notices", icon: Bell }
];
function SidebarNav({
  items,
  onClose
}) {
  const router = useRouterState();
  const pathname = router.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex flex-col gap-0.5 px-3", children: items.map(({ label, href, icon: Icon }) => {
    const isActive = pathname.startsWith(href);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: href,
        onClick: onClose,
        "data-ocid": `nav-${label.toLowerCase().replace(/ /g, "-")}`,
        className: cn(
          "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
          isActive ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
        ),
        children: [
          isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
        ]
      },
      href
    );
  }) });
}
function SidebarContent({
  navItems,
  onClose
}) {
  const { data: profile } = useUserProfile();
  const { clear } = useInternetIdentity();
  const { data: unreadCount } = useUnreadCount();
  const [profileOpen, setProfileOpen] = reactExports.useState(false);
  function handleLogout() {
    clear();
    window.location.href = "/";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full bg-primary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-5 border-b border-white/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-sm leading-tight font-display truncate", children: "Sanskar International" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs", children: "School ERP" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarNav, { items: navItems, onClose }) }),
    unreadCount !== void 0 && Number(unreadCount) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-white/60", children: [
      Number(unreadCount),
      " unread notice",
      Number(unreadCount) > 1 ? "s" : ""
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-white/10 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "user-profile-toggle",
          onClick: () => setProfileOpen((v) => !v),
          className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold shrink-0", children: (profile == null ? void 0 : profile.name) ? getInitials(profile.name) : "?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-medium truncate", children: (profile == null ? void 0 : profile.name) ?? "User" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs capitalize", children: (profile == null ? void 0 : profile.role) ?? "admin" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ChevronDown,
              {
                className: cn(
                  "w-4 h-4 text-white/60 transition-transform",
                  profileOpen && "rotate-180"
                )
              }
            )
          ]
        }
      ),
      profileOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "logout-btn",
          onClick: handleLogout,
          className: "mt-1 w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-sm transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
            "Sign out"
          ]
        }
      )
    ] })
  ] });
}
function AdminLayout({ children, pageTitle }) {
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-screen bg-background overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:flex w-60 shrink-0 flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarContent, { navItems: adminNavItems }) }),
    mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-40 bg-foreground/40 lg:hidden",
        onClick: () => setMobileOpen(false),
        onKeyDown: (e) => e.key === "Escape" && setMobileOpen(false),
        role: "button",
        tabIndex: -1,
        "aria-label": "Close menu"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "aside",
      {
        className: cn(
          "fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setMobileOpen(false),
              className: "absolute top-4 right-4 text-white/70 hover:text-white z-10",
              "aria-label": "Close menu",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SidebarContent,
            {
              navItems: adminNavItems,
              onClose: () => setMobileOpen(false)
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col min-w-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-card border-b border-border px-4 lg:px-6 h-14 flex items-center gap-3 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "mobile-menu-btn",
            onClick: () => setMobileOpen(true),
            className: "lg:hidden p-2 rounded-lg hover:bg-muted",
            "aria-label": "Open menu",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground truncate", children: pageTitle ?? "Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 overflow-y-auto p-4 lg:p-6 bg-background", children })
    ] })
  ] });
}
export {
  AdminLayout as A,
  FileText as F
};
