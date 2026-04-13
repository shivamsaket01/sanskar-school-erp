import { Bell, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import { Skeleton } from "../../components/ui/skeleton";
import { useClasses } from "../../hooks/useClasses";
import { useCreateNotice, useNoticesByRole } from "../../hooks/useNotices";
import { TeacherLayout } from "../../layouts/TeacherLayout";
import { cn, formatDate } from "../../lib/utils";
import { RecipientType } from "../../types";
import type { ClassId, Notice } from "../../types";

type RecipientOption = {
  value: RecipientType;
  label: string;
};

const RECIPIENT_OPTIONS: RecipientOption[] = [
  { value: RecipientType.all, label: "All (Students & Teachers)" },
  { value: RecipientType.studentsOnly, label: "Students Only" },
  { value: RecipientType.teachersOnly, label: "Teachers Only" },
  { value: RecipientType.specificClass, label: "Specific Class" },
];

function recipientLabel(type: RecipientType): string {
  const opt = RECIPIENT_OPTIONS.find((o) => o.value === type);
  return opt?.label ?? String(type);
}

function NoticeDetailModal({
  notice,
  onClose,
}: {
  notice: Notice;
  onClose: () => void;
}) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{notice.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <StatusBadge
              variant={notice.isActive ? "active" : "inactive"}
              label={notice.isActive ? "Active" : "Inactive"}
            />
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              {recipientLabel(notice.recipientType)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Published: {formatDate(notice.publishDate)}
          </p>
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
              {notice.content}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CreateNoticeForm({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [recipientType, setRecipientType] = useState<RecipientType>(
    RecipientType.all,
  );
  const [targetClassId, setTargetClassId] = useState<ClassId | null>(null);

  const { data: classes = [] } = useClasses();
  const createNotice = useCreateNotice();

  const showClassPicker = recipientType === RecipientType.specificClass;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Title and content are required");
      return;
    }
    if (showClassPicker && !targetClassId) {
      toast.error("Please select a class");
      return;
    }
    try {
      await createNotice.mutateAsync({
        title: title.trim(),
        content: content.trim(),
        recipientType,
        targetClassId: showClassPicker
          ? (targetClassId ?? undefined)
          : undefined,
        targetSectionId: undefined,
      });
      toast.success("Notice created successfully!");
      onSuccess();
    } catch {
      toast.error("Failed to create notice");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label
          htmlFor="notice-title"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
        >
          Title *
        </label>
        <input
          id="notice-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter notice title"
          data-ocid="notice-title-input"
          required
          className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="notice-content"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
        >
          Content *
        </label>
        <textarea
          id="notice-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write notice content..."
          rows={5}
          data-ocid="notice-content-input"
          required
          className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="notice-recipient"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
        >
          Recipients
        </label>
        <select
          id="notice-recipient"
          value={recipientType}
          onChange={(e) => {
            setRecipientType(e.target.value as RecipientType);
            setTargetClassId(null);
          }}
          data-ocid="notice-recipient-select"
          className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {RECIPIENT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {showClassPicker && (
        <div className="space-y-1">
          <label
            htmlFor="notice-class"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
          >
            Target Class *
          </label>
          <select
            id="notice-class"
            value={targetClassId?.toString() ?? ""}
            onChange={(e) =>
              setTargetClassId(e.target.value ? BigInt(e.target.value) : null)
            }
            data-ocid="notice-class-select"
            className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c.id.toString()} value={c.id.toString()}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex gap-2 pt-2">
        <Button
          type="submit"
          disabled={createNotice.isPending}
          data-ocid="submit-notice-btn"
          className="flex-1 bg-primary text-primary-foreground"
        >
          {createNotice.isPending ? "Creating..." : "Create Notice"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="cancel-notice-btn"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function TeacherNoticesPage() {
  const { data: notices = [], isLoading } = useNoticesByRole();
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const activeNotices = notices.filter((n) => n.isActive);
  const allNotices = notices;

  return (
    <TeacherLayout pageTitle="Notices">
      <PageHeader
        title="Notices & Announcements"
        subtitle="School announcements and your posted notices"
        breadcrumb={["Teacher", "Notices"]}
        action={
          <Button
            onClick={() => setShowCreate(true)}
            data-ocid="create-notice-btn"
            className="bg-primary text-primary-foreground"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Create Notice
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Total Notices
          </p>
          <p className="text-2xl font-bold text-foreground font-display mt-1">
            {allNotices.length}
          </p>
        </div>
        <div className="bg-card border border-accent/20 bg-accent/5 rounded-xl p-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Active
          </p>
          <p className="text-2xl font-bold text-accent font-display mt-1">
            {activeNotices.length}
          </p>
        </div>
        <div className="bg-card border border-muted rounded-xl p-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Archived
          </p>
          <p className="text-2xl font-bold text-foreground font-display mt-1">
            {allNotices.length - activeNotices.length}
          </p>
        </div>
      </div>

      {/* Notices List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : notices.length === 0 ? (
        <div className="bg-card border border-border rounded-xl">
          <EmptyState
            icon={<Bell className="w-8 h-8" />}
            title="No notices yet"
            description="Create a notice to inform students and teachers"
            action={
              <Button
                onClick={() => setShowCreate(true)}
                data-ocid="empty-create-notice-btn"
                className="bg-primary text-primary-foreground"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Create Notice
              </Button>
            }
          />
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((notice) => (
            <button
              key={notice.id.toString()}
              type="button"
              onClick={() => setSelectedNotice(notice)}
              data-ocid="notice-card"
              className={cn(
                "w-full text-left bg-card border rounded-xl p-5 transition-smooth hover:shadow-md",
                notice.isActive
                  ? "border-border"
                  : "border-border/50 opacity-70",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                      notice.isActive
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Bell className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-foreground text-sm">
                      {notice.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {notice.content}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">
                        {formatDate(notice.publishDate)}
                      </span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">
                        {recipientLabel(notice.recipientType)}
                      </span>
                    </div>
                  </div>
                </div>
                <StatusBadge
                  variant={notice.isActive ? "active" : "inactive"}
                  label={notice.isActive ? "Active" : "Archived"}
                  className="shrink-0"
                />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <NoticeDetailModal
          notice={selectedNotice}
          onClose={() => setSelectedNotice(null)}
        />
      )}

      {/* Create Notice Dialog */}
      <Dialog
        open={showCreate}
        onOpenChange={(open) => !open && setShowCreate(false)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Create Notice</DialogTitle>
          </DialogHeader>
          <CreateNoticeForm
            onClose={() => setShowCreate(false)}
            onSuccess={() => setShowCreate(false)}
          />
        </DialogContent>
      </Dialog>
    </TeacherLayout>
  );
}
