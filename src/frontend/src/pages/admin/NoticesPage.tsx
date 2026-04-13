import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Calendar, Eye, Plus, Trash2, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import {
  useCreateNotice,
  useDeleteNotice,
  useNotices,
} from "../../hooks/useNotices";
import { AdminLayout } from "../../layouts/AdminLayout";
import { formatDate } from "../../lib/utils";
import {
  type CreateNoticeRequest,
  type Notice,
  RecipientType,
} from "../../types";

// ── Recipient helpers ─────────────────────────────────────────────────────────

const RECIPIENT_OPTIONS = [
  { value: RecipientType.all, label: "All (Students & Teachers)" },
  { value: RecipientType.teachersOnly, label: "Teachers Only" },
  { value: RecipientType.studentsOnly, label: "Students Only" },
  { value: RecipientType.specificClass, label: "Specific Class" },
  { value: RecipientType.specificSection, label: "Specific Section" },
];

function recipientLabel(rt: RecipientType): string {
  return RECIPIENT_OPTIONS.find((o) => o.value === rt)?.label ?? String(rt);
}

function recipientBadgeVariant(
  rt: RecipientType,
): "info" | "teacher" | "student" | "default" {
  if (rt === RecipientType.all) return "info";
  if (rt === RecipientType.teachersOnly) return "teacher";
  if (rt === RecipientType.studentsOnly) return "student";
  return "default";
}

// ── Create / Edit Modal ───────────────────────────────────────────────────────

interface NoticeFormState {
  title: string;
  content: string;
  recipientType: RecipientType;
}

const EMPTY_FORM: NoticeFormState = {
  title: "",
  content: "",
  recipientType: RecipientType.all,
};

interface CreateNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

function CreateNoticeModal({ open, onClose }: CreateNoticeModalProps) {
  const [form, setForm] = useState<NoticeFormState>(EMPTY_FORM);
  const { mutateAsync: createNotice, isPending } = useCreateNotice();

  function handleClose() {
    setForm(EMPTY_FORM);
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required.");
      return;
    }
    try {
      const req: CreateNoticeRequest = {
        title: form.title.trim(),
        content: form.content.trim(),
        recipientType: form.recipientType,
      };
      await createNotice(req);
      toast.success("Notice published successfully.");
      handleClose();
    } catch {
      toast.error("Failed to publish notice. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">New Notice</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-1">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="notice-title">Title *</Label>
            <Input
              id="notice-title"
              data-ocid="notice-title-input"
              placeholder="e.g. Annual Sports Day 2025–26"
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, title: e.target.value }))
              }
              maxLength={200}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="notice-content">Content *</Label>
            <Textarea
              id="notice-content"
              data-ocid="notice-content-input"
              placeholder="Write the full notice text here…"
              value={form.content}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, content: e.target.value }))
              }
              rows={5}
              required
              className="resize-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="notice-recipient">Recipient Type *</Label>
            <Select
              value={form.recipientType}
              onValueChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  recipientType: v as RecipientType,
                }))
              }
            >
              <SelectTrigger
                id="notice-recipient"
                data-ocid="notice-recipient-select"
              >
                <SelectValue placeholder="Select recipients" />
              </SelectTrigger>
              <SelectContent>
                {RECIPIENT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isPending}
              data-ocid="notice-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="notice-submit-btn"
            >
              {isPending ? "Publishing…" : "Publish Notice"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Notice Detail Modal ───────────────────────────────────────────────────────

interface NoticeDetailModalProps {
  notice: Notice | null;
  onClose: () => void;
  onDelete: (id: bigint) => void;
}

function NoticeDetailModal({
  notice,
  onClose,
  onDelete,
}: NoticeDetailModalProps) {
  if (!notice) return null;
  return (
    <Dialog open={!!notice} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-start justify-between gap-3">
            <DialogTitle className="font-display text-lg leading-snug pr-8">
              {notice.title}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex flex-col gap-4 pt-1">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(notice.publishDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <StatusBadge
                variant={recipientBadgeVariant(notice.recipientType)}
                label={recipientLabel(notice.recipientType)}
              />
            </span>
            <StatusBadge
              variant={notice.isActive ? "active" : "inactive"}
              label={notice.isActive ? "Active" : "Inactive"}
            />
          </div>

          {/* Content */}
          <div className="rounded-lg bg-muted/40 border border-border p-4 text-sm text-foreground leading-relaxed whitespace-pre-wrap">
            {notice.content}
          </div>
        </div>

        <DialogFooter className="pt-2 flex-row justify-between">
          <Button
            type="button"
            variant="destructive"
            size="sm"
            data-ocid="notice-delete-btn"
            onClick={() => {
              onDelete(notice.id);
              onClose();
            }}
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" />
            Delete
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            data-ocid="notice-detail-close-btn"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Notice Row Card ───────────────────────────────────────────────────────────

interface NoticeRowProps {
  notice: Notice;
  onView: (n: Notice) => void;
  onDelete: (id: bigint) => void;
}

function NoticeRow({ notice, onView, onDelete }: NoticeRowProps) {
  return (
    <tr
      data-ocid="notice-row"
      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors group"
    >
      <td className="px-4 py-3 min-w-0">
        <button
          type="button"
          className="text-sm font-medium text-foreground text-left hover:text-primary transition-colors line-clamp-1"
          onClick={() => onView(notice)}
          data-ocid="notice-title-link"
        >
          {notice.title}
        </button>
        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
          {notice.content}
        </p>
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <StatusBadge
          variant={recipientBadgeVariant(notice.recipientType)}
          label={recipientLabel(notice.recipientType)}
        />
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
        {formatDate(notice.publishDate)}
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <StatusBadge
          variant={notice.isActive ? "active" : "inactive"}
          label={notice.isActive ? "Active" : "Inactive"}
        />
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            aria-label="View notice"
            data-ocid="notice-view-btn"
            onClick={() => onView(notice)}
            className="p-1.5 rounded hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Delete notice"
            data-ocid="notice-delete-row-btn"
            onClick={() => onDelete(notice.id)}
            className="p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function NoticesPage() {
  const { data: notices = [], isLoading } = useNotices();
  const { mutateAsync: deleteNotice, isPending: isDeleting } =
    useDeleteNotice();

  const [createOpen, setCreateOpen] = useState(false);
  const [detailNotice, setDetailNotice] = useState<Notice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  async function handleDelete() {
    if (deleteTarget == null) return;
    try {
      await deleteNotice(deleteTarget);
      toast.success("Notice deleted.");
    } catch {
      toast.error("Failed to delete notice.");
    } finally {
      setDeleteTarget(null);
    }
  }

  return (
    <AdminLayout pageTitle="Notices">
      <PageHeader
        title="Notices & Announcements"
        subtitle="Create and manage school notices for students and staff"
        breadcrumb={["Admin", "Notices"]}
        action={
          <Button
            type="button"
            data-ocid="add-notice-btn"
            onClick={() => setCreateOpen(true)}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            New Notice
          </Button>
        }
      />

      {/* Summary strip */}
      {!isLoading && notices.length > 0 && (
        <div className="flex flex-wrap gap-4 mb-5">
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm">
            <Bell className="w-4 h-4 text-primary" />
            <span className="font-semibold text-foreground">
              {notices.length}
            </span>
            <span className="text-muted-foreground">Total notices</span>
          </div>
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-semibold text-foreground">
              {notices.filter((n) => n.isActive).length}
            </span>
            <span className="text-muted-foreground">Active</span>
          </div>
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-muted-foreground" />
            <span className="font-semibold text-foreground">
              {notices.filter((n) => !n.isActive).length}
            </span>
            <span className="text-muted-foreground">Inactive</span>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : notices.length === 0 ? (
          <EmptyState
            icon={<Bell className="w-8 h-8" />}
            title="No notices published yet"
            description="Create your first notice to share announcements with students and teachers."
            action={
              <Button
                type="button"
                data-ocid="empty-add-notice-btn"
                onClick={() => setCreateOpen(true)}
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Create First Notice
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Notice
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Recipients
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Posted Date
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {notices.map((notice) => (
                  <NoticeRow
                    key={notice.id.toString()}
                    notice={notice}
                    onView={setDetailNotice}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateNoticeModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />

      <NoticeDetailModal
        notice={detailNotice}
        onClose={() => setDetailNotice(null)}
        onDelete={setDeleteTarget}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Notice"
        description="This notice will be permanently removed and cannot be recovered. Continue?"
        confirmLabel="Delete"
        onConfirm={handleDelete}
        loading={isDeleting}
        variant="destructive"
      />
    </AdminLayout>
  );
}
