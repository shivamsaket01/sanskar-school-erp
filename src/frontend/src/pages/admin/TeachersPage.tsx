import { useNavigate } from "@tanstack/react-router";
import { Edit2, GraduationCap, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  useCreateTeacher,
  useDeleteTeacher,
  useTeachers,
  useUpdateTeacher,
} from "../../hooks/useTeachers";
import { AdminLayout } from "../../layouts/AdminLayout";
import type { Teacher, TeacherId, UserId } from "../../types";

// ── Teacher Form ────────────────────────────────────────────────────────────

interface TeacherFormData {
  name: string;
  employeeId: string;
  email: string;
  phone: string;
  qualification: string;
  subjects: string;
}

const emptyForm: TeacherFormData = {
  name: "",
  employeeId: "",
  email: "",
  phone: "",
  qualification: "",
  subjects: "",
};

interface TeacherFormModalProps {
  open: boolean;
  onClose: () => void;
  editTeacher?: Teacher | null;
}

function TeacherFormModal({
  open,
  onClose,
  editTeacher,
}: TeacherFormModalProps) {
  const [form, setForm] = useState<TeacherFormData>(() =>
    editTeacher
      ? {
          name: "",
          employeeId: editTeacher.employeeId,
          email: "",
          phone: editTeacher.phone,
          qualification: editTeacher.qualification,
          subjects: editTeacher.subjects.join(", "),
        }
      : emptyForm,
  );

  const createTeacher = useCreateTeacher();
  const updateTeacher = useUpdateTeacher();
  const isLoading = createTeacher.isPending || updateTeacher.isPending;

  if (!open) return null;

  function handleChange(field: keyof TeacherFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subjects = form.subjects
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editTeacher) {
        await updateTeacher.mutateAsync({
          id: editTeacher.id,
          req: {
            employeeId: form.employeeId || undefined,
            phone: form.phone || undefined,
            qualification: form.qualification || undefined,
            subjects: subjects.length ? subjects : undefined,
          },
        });
        toast.success("Teacher updated successfully");
      } else {
        await createTeacher.mutateAsync({
          employeeId: form.employeeId,
          phone: form.phone,
          qualification: form.qualification,
          subjects,
          userId: form.email as unknown as UserId,
        });
        toast.success("Teacher added successfully");
      }
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40">
      <div className="bg-card border border-border rounded-2xl shadow-xl w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-bold text-foreground font-display">
            {editTeacher ? "Edit Teacher" : "Add New Teacher"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg hover:bg-muted transition-smooth"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!editTeacher && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="tf-name">Full Name *</Label>
                <Input
                  id="tf-name"
                  data-ocid="teacher-form-name"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tf-email">Email *</Label>
                <Input
                  id="tf-email"
                  type="email"
                  data-ocid="teacher-form-email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="teacher@school.edu"
                  required
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="tf-emp-id">Employee ID *</Label>
              <Input
                id="tf-emp-id"
                data-ocid="teacher-form-employee-id"
                value={form.employeeId}
                onChange={(e) => handleChange("employeeId", e.target.value)}
                placeholder="e.g. EMP-001"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tf-phone">Phone</Label>
              <Input
                id="tf-phone"
                data-ocid="teacher-form-phone"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="e.g. 9876543210"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tf-qualification">Qualification</Label>
            <Input
              id="tf-qualification"
              data-ocid="teacher-form-qualification"
              value={form.qualification}
              onChange={(e) => handleChange("qualification", e.target.value)}
              placeholder="e.g. M.Sc. Mathematics"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tf-subjects">Subjects (comma-separated)</Label>
            <Input
              id="tf-subjects"
              data-ocid="teacher-form-subjects"
              value={form.subjects}
              onChange={(e) => handleChange("subjects", e.target.value)}
              placeholder="e.g. Mathematics, Physics"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="teacher-form-submit"
              disabled={isLoading}
            >
              {isLoading
                ? "Saving..."
                : editTeacher
                  ? "Save Changes"
                  : "Add Teacher"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── TeachersPage ─────────────────────────────────────────────────────────────

export default function TeachersPage() {
  const navigate = useNavigate();
  const { data: teachers = [], isLoading } = useTeachers();
  const deleteTeacher = useDeleteTeacher();

  const [modalOpen, setModalOpen] = useState(false);
  const [editTeacher, setEditTeacher] = useState<Teacher | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TeacherId | null>(null);
  const [search, setSearch] = useState("");

  const filtered = search
    ? teachers.filter(
        (t) =>
          t.employeeId.toLowerCase().includes(search.toLowerCase()) ||
          t.subjects.some((s) =>
            s.toLowerCase().includes(search.toLowerCase()),
          ) ||
          t.qualification.toLowerCase().includes(search.toLowerCase()),
      )
    : teachers;

  const columns = [
    { key: "employeeId", header: "Employee ID" },
    { key: "qualification", header: "Qualification" },
    { key: "phone", header: "Phone" },
    {
      key: "subjects",
      header: "Subjects",
      render: (val: unknown) => {
        const subjects = val as string[];
        if (!subjects.length)
          return <span className="text-muted-foreground">—</span>;
        return (
          <div className="flex flex-wrap gap-1">
            {subjects.slice(0, 3).map((s) => (
              <span
                key={s}
                className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-primary/10 text-primary font-medium"
              >
                {s}
              </span>
            ))}
            {subjects.length > 3 && (
              <span className="text-xs text-muted-foreground">
                +{subjects.length - 3}
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "assignedClasses",
      header: "Classes",
      render: (val: unknown) => {
        const classes = val as bigint[];
        return classes.length > 0 ? (
          <span className="text-sm text-foreground">
            {classes.length} assigned
          </span>
        ) : (
          <span className="text-muted-foreground text-sm">None</span>
        );
      },
    },
    {
      key: "isActive",
      header: "Status",
      render: (val: unknown) => (
        <StatusBadge
          variant={(val as boolean) ? "active" : "inactive"}
          label={(val as boolean) ? "Active" : "Inactive"}
        />
      ),
    },
    {
      key: "id",
      header: "Actions",
      render: (_val: unknown, row: Teacher) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            data-ocid="edit-teacher-btn"
            aria-label="Edit teacher"
            onClick={(e) => {
              e.stopPropagation();
              setEditTeacher(row);
              setModalOpen(true);
            }}
            className="p-1.5 rounded-lg hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-ocid="delete-teacher-btn"
            aria-label="Delete teacher"
            onClick={(e) => {
              e.stopPropagation();
              setDeleteTarget(row.id);
            }}
            className="p-1.5 rounded-lg hover:bg-destructive/10 transition-smooth text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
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
      toast.success("Teacher deleted");
    } catch {
      toast.error("Failed to delete teacher");
    } finally {
      setDeleteTarget(null);
    }
  }

  return (
    <AdminLayout pageTitle="Teachers">
      <PageHeader
        title="Teachers"
        subtitle="Manage faculty records and assignments"
        breadcrumb={["Admin", "Teachers"]}
        action={
          <Button
            data-ocid="add-teacher-btn"
            onClick={openAdd}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Teacher
          </Button>
        }
      />

      <div className="mb-4">
        <div className="relative max-w-sm">
          <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            data-ocid="teachers-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID, subject, qualification..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {!isLoading && teachers.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="w-8 h-8" />}
          title="No teachers yet"
          description="Add faculty members to get started with class and subject assignments."
          action={
            <Button onClick={openAdd} className="gap-2">
              <Plus className="w-4 h-4" />
              Add First Teacher
            </Button>
          }
        />
      ) : (
        <DataTable<Teacher>
          columns={columns}
          data={filtered}
          loading={isLoading}
          rowKey={(row) => row.id.toString()}
          onRowClick={(row) => navigate({ to: `/admin/teachers/${row.id}` })}
          emptyMessage={
            search ? `No teachers match "${search}".` : "No teachers found."
          }
        />
      )}

      <TeacherFormModal
        open={modalOpen}
        onClose={closeModal}
        editTeacher={editTeacher}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Teacher"
        description="This will permanently remove the teacher record and all associated data. This action cannot be undone."
        confirmLabel="Delete Teacher"
        variant="destructive"
        loading={deleteTeacher.isPending}
        onConfirm={handleDelete}
      />
    </AdminLayout>
  );
}
