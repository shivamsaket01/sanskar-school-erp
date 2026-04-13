import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  CalendarCheck,
  ChevronDown,
  DollarSign,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { useUnreadCount } from "../hooks/useNotices";
import { useUserProfile } from "../hooks/useUserProfile";
import { cn, getInitials } from "../lib/utils";

const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Students", href: "/admin/students", icon: GraduationCap },
  { label: "Teachers", href: "/admin/teachers", icon: Users },
  { label: "Classes", href: "/admin/classes", icon: BookOpen },
  { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
  { label: "Exams", href: "/admin/exams", icon: FileText },
  { label: "Fees", href: "/admin/fees", icon: DollarSign },
  { label: "Notices", href: "/admin/notices", icon: Bell },
];

function SidebarNav({
  items,
  onClose,
}: {
  items: {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
  onClose?: () => void;
}) {
  const router = useRouterState();
  const pathname = router.location.pathname;

  return (
    <nav className="flex flex-col gap-0.5 px-3">
      {items.map(({ label, href, icon: Icon }) => {
        const isActive = pathname.startsWith(href);
        return (
          <Link
            key={href}
            to={href as "/admin/dashboard"}
            onClick={onClose}
            data-ocid={`nav-${label.toLowerCase().replace(/ /g, "-")}`}
            className={cn(
              "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
              isActive
                ? "bg-white/15 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white",
            )}
          >
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
            )}
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarContent({
  navItems,
  onClose,
}: {
  navItems: typeof adminNavItems;
  onClose?: () => void;
}) {
  const { data: profile } = useUserProfile();
  const { clear } = useInternetIdentity();
  const { data: unreadCount } = useUnreadCount();
  const [profileOpen, setProfileOpen] = useState(false);

  function handleLogout() {
    clear();
    window.location.href = "/";
  }

  return (
    <div className="flex flex-col h-full bg-primary">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-white font-bold text-sm leading-tight font-display truncate">
            Sanskar International
          </p>
          <p className="text-white/60 text-xs">School ERP</p>
        </div>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav items={navItems} onClose={onClose} />
      </div>

      {/* Unread badge */}
      {unreadCount !== undefined && Number(unreadCount) > 0 && (
        <div className="px-5 py-2">
          <span className="text-xs text-white/60">
            {Number(unreadCount)} unread notice
            {Number(unreadCount) > 1 ? "s" : ""}
          </span>
        </div>
      )}

      {/* User */}
      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          data-ocid="user-profile-toggle"
          onClick={() => setProfileOpen((v) => !v)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 transition-smooth"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {profile?.name ? getInitials(profile.name) : "?"}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-white text-sm font-medium truncate">
              {profile?.name ?? "User"}
            </p>
            <p className="text-white/60 text-xs capitalize">
              {profile?.role ?? "admin"}
            </p>
          </div>
          <ChevronDown
            className={cn(
              "w-4 h-4 text-white/60 transition-transform",
              profileOpen && "rotate-180",
            )}
          />
        </button>
        {profileOpen && (
          <button
            type="button"
            data-ocid="logout-btn"
            onClick={handleLogout}
            className="mt-1 w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-sm transition-smooth"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        )}
      </div>
    </div>
  );
}

interface AdminLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

export function AdminLayout({ children, pageTitle }: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col">
        <SidebarContent navItems={adminNavItems} />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
          role="button"
          tabIndex={-1}
          aria-label="Close menu"
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full relative">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white z-10"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
          <SidebarContent
            navItems={adminNavItems}
            onClose={() => setMobileOpen(false)}
          />
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-card border-b border-border px-4 lg:px-6 h-14 flex items-center gap-3 shrink-0">
          <button
            type="button"
            data-ocid="mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h2 className="text-sm font-semibold text-foreground truncate">
            {pageTitle ?? "Admin"}
          </h2>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
