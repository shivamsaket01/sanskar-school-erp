import { Bell, BellOff, ChevronRight, X } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Skeleton } from "../../components/ui/skeleton";
import {
  useMarkNoticeRead,
  useNoticesByRole,
  useUnreadCount,
} from "../../hooks/useNotices";
import { StudentLayout } from "../../layouts/StudentLayout";
import { formatDate } from "../../lib/utils";
import { cn } from "../../lib/utils";
import type { Notice } from "../../types";

interface NoticeDetailProps {
  notice: Notice;
  onClose: () => void;
}

function NoticeDetail({ notice, onClose }: NoticeDetailProps) {
  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-0 p-4 max-w-none w-full h-full bg-transparent flex items-center justify-center border-0 outline-none"
      aria-labelledby="notice-detail-title"
      onClose={onClose}
    >
      <div
        className="absolute inset-0 bg-foreground/30"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden z-10">
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-border">
          <div className="flex-1 min-w-0">
            <h2
              id="notice-detail-title"
              className="font-bold text-foreground font-display leading-tight"
            >
              {notice.title}
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Posted on {formatDate(notice.publishDate)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
            aria-label="Close notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <StatusBadge
              variant={notice.isActive ? "active" : "inactive"}
              label={notice.isActive ? "Active" : "Expired"}
            />
            {notice.targetClassId && (
              <StatusBadge variant="info" label="Class Specific" />
            )}
          </div>
          <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
            {notice.content}
          </p>
        </div>
      </div>
    </dialog>
  );
}

function NoticeCard({
  notice,
  isUnread,
  onClick,
}: { notice: Notice; isUnread: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      data-ocid={`notice-card-${notice.id}`}
      onClick={onClick}
      className={cn(
        "w-full text-left rounded-xl border p-4 transition-smooth group flex items-start gap-3",
        isUnread
          ? "bg-primary/5 border-primary/30 hover:border-primary/50 hover:bg-primary/8"
          : "bg-card border-border hover:border-border hover:bg-muted/20",
      )}
    >
      <div
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
          isUnread
            ? "bg-primary/10 text-primary"
            : "bg-muted text-muted-foreground",
        )}
      >
        <Bell className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {isUnread && (
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
          )}
          <p
            className={cn(
              "font-medium text-sm truncate",
              isUnread ? "text-foreground" : "text-foreground",
            )}
          >
            {notice.title}
          </p>
          {!notice.isActive && (
            <StatusBadge
              variant="inactive"
              label="Expired"
              className="shrink-0"
            />
          )}
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {notice.content}
        </p>
        <p className="text-[10px] text-muted-foreground mt-2">
          {formatDate(notice.publishDate)}
        </p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 mt-1" />
    </button>
  );
}

export default function StudentNoticesPage() {
  const { data: notices = [], isLoading } = useNoticesByRole();
  const { data: rawUnread } = useUnreadCount();
  const markReadMutation = useMarkNoticeRead();
  const [selected, setSelected] = useState<Notice | null>(null);
  const [filter, setFilter] = useState<"all" | "unread" | "active">("all");

  // Track which notices were read in this session (for UI optimism)
  const [readInSession, setReadInSession] = useState<Set<string>>(new Set());

  const unreadCount = Number(rawUnread ?? 0n);

  function handleOpen(notice: Notice) {
    setSelected(notice);
    if (!readInSession.has(notice.id.toString())) {
      markReadMutation.mutate(notice.id);
      setReadInSession((prev) => new Set([...prev, notice.id.toString()]));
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
    (a, b) => Number(b.publishDate) - Number(a.publishDate),
  );

  return (
    <StudentLayout pageTitle="Notices">
      <PageHeader
        title="Notices"
        subtitle="School announcements and updates"
        breadcrumb={["Student", "Notices"]}
      />

      {/* Unread banner */}
      {unreadCount > 0 && (
        <div
          data-ocid="unread-banner"
          className="mb-5 flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl p-3"
        >
          <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Bell className="w-4 h-4 text-primary" />
          </span>
          <p className="text-sm text-foreground flex-1">
            You have{" "}
            <strong className="text-primary">
              {unreadCount} unread notice{unreadCount !== 1 ? "s" : ""}
            </strong>
            . Click a notice to mark it as read.
          </p>
        </div>
      )}

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-5" data-ocid="notice-filters">
        {(["all", "unread", "active"] as const).map((f) => (
          <button
            key={f}
            type="button"
            data-ocid={`filter-${f}`}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-lg text-xs font-medium border transition-colors capitalize",
              filter === f
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40",
            )}
          >
            {f === "unread"
              ? `Unread (${unreadCount})`
              : f === "all"
                ? `All (${notices.length})`
                : "Active"}
          </button>
        ))}
      </div>

      {/* Notices list */}
      {isLoading ? (
        <div className="space-y-3">
          {["nl1", "nl2", "nl3", "nl4"].map((k) => (
            <Skeleton key={k} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : sortedNotices.length === 0 ? (
        <div
          data-ocid="notices-empty"
          className="flex flex-col items-center justify-center h-48 bg-card border border-border rounded-xl text-center"
        >
          <BellOff className="w-10 h-10 text-muted-foreground/40 mb-3" />
          <p className="font-semibold text-foreground">
            {filter === "unread" ? "No unread notices" : "No notices"}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {filter === "unread"
              ? "You've read all notices. "
              : "School announcements will appear here."}
          </p>
          {filter !== "all" && (
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="mt-3 text-xs text-primary hover:underline"
            >
              Show all notices
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {sortedNotices.map((notice: Notice) => {
            const isUnread = !readInSession.has(notice.id.toString());
            return (
              <NoticeCard
                key={notice.id.toString()}
                notice={notice}
                isUnread={isUnread}
                onClick={() => handleOpen(notice)}
              />
            );
          })}
        </div>
      )}

      {/* Notice Detail Modal */}
      {selected && <NoticeDetail notice={selected} onClose={handleClose} />}
    </StudentLayout>
  );
}
