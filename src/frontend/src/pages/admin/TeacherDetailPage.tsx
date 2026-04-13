import { useNavigate, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  Edit2,
  GraduationCap,
  LayoutGrid,
  Loader2,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { PageLoader } from "../../components/ui/LoadingSpinner";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useClasses } from "../../hooks/useClasses";
import {
  useAssignTeacherToClass,
  useDeleteTeacher,
  useTeacher,
  useUpdateTeacher,
} from "../../hooks/useTeachers";
import { AdminLayout } from "../../layouts/AdminLayout";
import { formatDate } from "../../lib/utils";
import type { Class, TeacherId } from "../../types";

// ── Detail Field ─────────────────────────────────────────────────────────────

function DetailField({
  label,
  value,
}: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className="font-semibold text-foreground">{value || "—"}</p>
    </div>
  );
}

// ── Edit Modal ────────────────────────────────────────────────────────────────

interface EditModalProps {
  teacherId: TeacherId;
  defaults: {
    employeeId: string;
    phone: string;
    qualification: string;
    subjects: string;
  };
  onClose: () => void;
}

function EditModal({ teacherId, defaults, onClose }: EditModalProps) {
  const [form, setForm] = useState(defaults);
  const updateTeacher = useUpdateTeacher();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subjects = form.subjects
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await updateTeacher.mutateAsync({
        id: teacherId,
        req: {
          employeeId: form.employeeId || undefined,
          phone: form.phone || undefined,
          qualification: form.qualification || undefined,
          subjects: subjects.length ? subjects : undefined,
        },
      });
      toast.success("Teacher updated");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40">
      <div className="bg-card border border-border rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-bold text-foreground font-display">
            Edit Teacher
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
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="ed-emp-id">Employee ID</Label>
              <Input
                id="ed-emp-id"
                data-ocid="edit-employee-id"
                value={form.employeeId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, employeeId: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ed-phone">Phone</Label>
              <Input
                id="ed-phone"
                data-ocid="edit-phone"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ed-qualification">Qualification</Label>
            <Input
              id="ed-qualification"
              data-ocid="edit-qualification"
              value={form.qualification}
              onChange={(e) =>
                setForm((f) => ({ ...f, qualification: e.target.value }))
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ed-subjects">Subjects (comma-separated)</Label>
            <Input
              id="ed-subjects"
              data-ocid="edit-subjects"
              value={form.subjects}
              onChange={(e) =>
                setForm((f) => ({ ...f, subjects: e.target.value }))
              }
              placeholder="e.g. Mathematics, Physics"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="edit-submit"
              disabled={updateTeacher.isPending}
            >
              {updateTeacher.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Class Assignment Section ──────────────────────────────────────────────────

interface ClassAssignmentProps {
  teacherId: TeacherId;
  assignedClassIds: bigint[];
  allClasses: Class[];
}

function ClassAssignmentSection({
  teacherId,
  assignedClassIds,
  allClasses,
}: ClassAssignmentProps) {
  const assignMutation = useAssignTeacherToClass();

  const assignedSet = new Set(assignedClassIds.map((id) => id.toString()));

  async function handleToggle(classId: bigint) {
    try {
      await assignMutation.mutateAsync({ teacherId, classId });
      toast.success("Class assignment updated");
    } catch {
      toast.error("Failed to update assignment");
    }
  }

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <LayoutGrid className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-foreground">Assigned Classes</h3>
        <span className="ml-auto text-xs text-muted-foreground">
          {assignedClassIds.length} of {allClasses.length} classes
        </span>
      </div>

      {allClasses.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No classes available to assign.
        </p>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-2"
          data-ocid="class-assignment-grid"
        >
          {allClasses.map((cls) => {
            const isAssigned = assignedSet.has(cls.id.toString());
            return (
              <button
                key={cls.id.toString()}
                type="button"
                data-ocid={`class-assign-${cls.id}`}
                disabled={assignMutation.isPending}
                onClick={() => handleToggle(cls.id)}
                className={
                  isAssigned
                    ? "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border-2 border-primary bg-primary/10 text-primary transition-smooth"
                    : "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border border-border bg-background text-foreground hover:border-primary/50 transition-smooth"
                }
              >
                {assignMutation.isPending ? (
                  <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                ) : (
                  <span
                    className={
                      isAssigned
                        ? "w-3 h-3 rounded-full bg-primary shrink-0"
                        : "w-3 h-3 rounded-full border-2 border-muted-foreground shrink-0"
                    }
                  />
                )}
                <span className="truncate">{cls.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Subject Assignment Section ────────────────────────────────────────────────

interface SubjectAssignmentProps {
  teacherId: TeacherId;
  currentSubjects: string[];
}

function SubjectAssignmentSection({ currentSubjects }: SubjectAssignmentProps) {
  const commonSubjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Hindi",
    "History",
    "Geography",
    "Civics",
    "Computer Science",
    "Economics",
    "Physical Education",
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-foreground">Subjects</h3>
      </div>

      {currentSubjects.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No subjects assigned yet.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2 mb-3" data-ocid="subject-tags">
          {currentSubjects.map((subject) => (
            <span
              key={subject}
              className="inline-flex items-center px-2.5 py-1 rounded-lg text-sm font-medium bg-primary/10 text-primary border border-primary/20"
            >
              {subject}
            </span>
          ))}
        </div>
      )}

      <p className="text-xs text-muted-foreground mt-2">
        Use the Edit button above to update subject assignments.
      </p>

      {/* Quick reference: common subjects */}
      <div className="mt-3 pt-3 border-t border-border">
        <p className="text-xs font-medium text-muted-foreground mb-2">
          Common subjects:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {commonSubjects.map((s) => (
            <span
              key={s}
              className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── TeacherDetailPage ─────────────────────────────────────────────────────────

export default function TeacherDetailPage() {
  const { id } = useParams({ from: "/admin/teachers/$id" });
  const navigate = useNavigate();
  const teacherId = id ? BigInt(id) : null;

  const { data: teacher, isLoading } = useTeacher(teacherId);
  const { data: allClasses = [] } = useClasses();
  const deleteTeacher = useDeleteTeacher();

  const [editOpen, setEditOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleDelete() {
    if (!teacher) return;
    try {
      await deleteTeacher.mutateAsync(teacher.id);
      toast.success("Teacher deleted");
      navigate({ to: "/admin/teachers" });
    } catch {
      toast.error("Failed to delete teacher");
    } finally {
      setConfirmDelete(false);
    }
  }

  return (
    <AdminLayout pageTitle="Teacher Profile">
      <PageHeader
        title="Teacher Profile"
        subtitle="View and manage teacher details"
        breadcrumb={["Admin", "Teachers", "Profile"]}
        action={
          teacher && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                data-ocid="edit-teacher-detail-btn"
                onClick={() => setEditOpen(true)}
                className="gap-2"
              >
                <Edit2 className="w-3.5 h-3.5" />
                Edit
              </Button>
              <Button
                variant="destructive"
                data-ocid="delete-teacher-detail-btn"
                onClick={() => setConfirmDelete(true)}
                className="gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </Button>
            </div>
          )
        }
      />

      {isLoading ? (
        <PageLoader />
      ) : !teacher ? (
        <div
          data-ocid="teacher-not-found"
          className="flex flex-col items-center justify-center gap-3 py-16 text-center"
        >
          <GraduationCap className="w-12 h-12 text-muted-foreground" />
          <h3 className="font-semibold text-foreground">Teacher not found</h3>
          <p className="text-sm text-muted-foreground">
            This teacher record may have been deleted.
          </p>
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/admin/teachers" })}
          >
            Back to Teachers
          </Button>
        </div>
      ) : (
        <div className="space-y-6 max-w-3xl">
          {/* Profile Card */}
          <div
            className="bg-card border border-border rounded-xl overflow-hidden"
            data-ocid="teacher-profile-card"
          >
            {/* Card header accent */}
            <div className="h-2 bg-primary" />
            <div className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-7 h-7 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground mb-0.5">
                    Employee
                  </p>
                  <h2 className="text-lg font-bold text-foreground font-display">
                    {teacher.employeeId}
                  </h2>
                  <div className="mt-1">
                    <StatusBadge
                      variant={teacher.isActive ? "active" : "inactive"}
                      label={teacher.isActive ? "Active" : "Inactive"}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
                <DetailField label="Employee ID" value={teacher.employeeId} />
                <DetailField label="Phone" value={teacher.phone} />
                <DetailField
                  label="Qualification"
                  value={teacher.qualification}
                />
                <DetailField
                  label="Joining Date"
                  value={formatDate(teacher.joiningDate)}
                />
                <DetailField
                  label="Classes Assigned"
                  value={`${teacher.assignedClasses.length} class${teacher.assignedClasses.length !== 1 ? "es" : ""}`}
                />
                <DetailField
                  label="Subjects"
                  value={
                    teacher.subjects.length
                      ? teacher.subjects.join(", ")
                      : "None"
                  }
                />
              </div>
            </div>
          </div>

          {/* Class Assignment */}
          <ClassAssignmentSection
            teacherId={teacher.id}
            assignedClassIds={teacher.assignedClasses}
            allClasses={allClasses}
          />

          {/* Subject Assignment */}
          <SubjectAssignmentSection
            teacherId={teacher.id}
            currentSubjects={teacher.subjects}
          />
        </div>
      )}

      {/* Edit Modal */}
      {editOpen && teacher && (
        <EditModal
          teacherId={teacher.id}
          defaults={{
            employeeId: teacher.employeeId,
            phone: teacher.phone,
            qualification: teacher.qualification,
            subjects: teacher.subjects.join(", "),
          }}
          onClose={() => setEditOpen(false)}
        />
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={(open) => !open && setConfirmDelete(false)}
        title="Delete Teacher"
        description="This will permanently remove this teacher and all associated data. This action cannot be undone."
        confirmLabel="Delete Teacher"
        variant="destructive"
        loading={deleteTeacher.isPending}
        onConfirm={handleDelete}
      />
    </AdminLayout>
  );
}
