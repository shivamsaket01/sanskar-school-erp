import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Hash,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  User,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";
import { Skeleton } from "../../components/ui/skeleton";
import { useClasses, useSections } from "../../hooks/useClasses";
import { useDeleteStudent, useStudent } from "../../hooks/useStudents";
import { useListUsers } from "../../hooks/useUserProfile";
import { AdminLayout } from "../../layouts/AdminLayout";
import { formatDate, formatDateStr, getInitials } from "../../lib/utils";

// ─── Detail field component ──────────────────────────────────────────────────

function DetailField({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | undefined;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          {label}
        </p>
        <p className="text-sm font-semibold text-foreground mt-0.5 break-words">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-6 flex items-start gap-6">
        <Skeleton className="w-20 h-20 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-5 w-20 mt-2" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(["a", "b", "c", "d", "e", "f"] as const).map((k) => (
          <div
            key={k}
            className="bg-card rounded-xl border border-border p-4 space-y-2"
          >
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-5 w-36" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function StudentDetailPage() {
  const { id } = useParams({ from: "/admin/students/$id" });
  const studentId = id ? BigInt(id) : null;

  const navigate = useNavigate();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const { data: student, isLoading } = useStudent(studentId);
  const { data: users = [] } = useListUsers();
  const { data: classes = [] } = useClasses();
  const { data: sections = [] } = useSections(student?.classId);
  const deleteStudentMutation = useDeleteStudent();

  const userInfo = useMemo(() => {
    if (!student) return null;
    return (
      users.find(
        (u) => u.principalId.toString() === student.userId.toString(),
      ) ?? null
    );
  }, [student, users]);

  const className = useMemo(
    () => classes.find((c) => c.id === student?.classId)?.name ?? "—",
    [classes, student],
  );

  const sectionName = useMemo(
    () => sections.find((s) => s.id === student?.sectionId)?.name ?? "—",
    [sections, student],
  );

  async function handleDelete() {
    if (!studentId) return;
    try {
      await deleteStudentMutation.mutateAsync(studentId);
      toast.success("Student deleted successfully");
      navigate({ to: "/admin/students" });
    } catch {
      toast.error("Failed to delete student");
    } finally {
      setDeleteOpen(false);
    }
  }

  return (
    <AdminLayout pageTitle="Student Profile">
      <PageHeader
        title="Student Profile"
        breadcrumb={["Admin", "Students", "Profile"]}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/admin/students" })}
              className="gap-1.5"
              data-ocid="back-to-students"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            {student && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid="edit-student-action"
                  onClick={() => setEditOpen(true)}
                  className="gap-1.5"
                >
                  <Pencil className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  data-ocid="delete-student-action"
                  onClick={() => setDeleteOpen(true)}
                  className="gap-1.5"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </>
            )}
          </div>
        }
      />

      {isLoading ? (
        <DetailSkeleton />
      ) : !student ? (
        <Card className="max-w-md mx-auto mt-12 text-center p-8">
          <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">
            Student Not Found
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            The student record you&apos;re looking for doesn&apos;t exist or has
            been removed.
          </p>
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/admin/students" })}
          >
            Back to Students
          </Button>
        </Card>
      ) : (
        <div className="max-w-3xl space-y-6">
          {/* Profile Hero */}
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-5">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-2xl font-display shrink-0">
                  {userInfo?.name ? getInitials(userInfo.name) : "S"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h2 className="text-xl font-bold text-foreground font-display truncate">
                      {userInfo?.name ?? "Unknown Student"}
                    </h2>
                    <StatusBadge
                      variant={student.isActive ? "active" : "inactive"}
                      label={student.isActive ? "Active" : "Inactive"}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {userInfo?.email ?? "No email on record"}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs bg-muted/60 text-muted-foreground px-2.5 py-1 rounded-full">
                      <Hash className="w-3 h-3" />
                      Roll: {student.rollNumber}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-muted/60 text-muted-foreground px-2.5 py-1 rounded-full">
                      <BookOpen className="w-3 h-3" />
                      {className} — {sectionName}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-muted/60 text-muted-foreground px-2.5 py-1 rounded-full">
                      <CalendarDays className="w-3 h-3" />
                      Enrolled {formatDate(student.enrollmentDate)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Personal Information
                </CardTitle>
              </CardHeader>
              <Separator />
              <CardContent className="p-4 space-y-4">
                <DetailField
                  icon={User}
                  label="Full Name"
                  value={userInfo?.name}
                />
                <DetailField
                  icon={Mail}
                  label="Email Address"
                  value={userInfo?.email}
                />
                <DetailField
                  icon={CalendarDays}
                  label="Date of Birth"
                  value={
                    student.dateOfBirth
                      ? formatDateStr(student.dateOfBirth)
                      : undefined
                  }
                />
                <DetailField
                  icon={Phone}
                  label="Phone Number"
                  value={student.phone}
                />
                <DetailField
                  icon={MapPin}
                  label="Address"
                  value={student.address}
                />
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Academic Information
                </CardTitle>
              </CardHeader>
              <Separator />
              <CardContent className="p-4 space-y-4">
                <DetailField
                  icon={Hash}
                  label="Roll Number"
                  value={student.rollNumber}
                />
                <DetailField icon={BookOpen} label="Class" value={className} />
                <DetailField
                  icon={GraduationCap}
                  label="Section"
                  value={sectionName}
                />
                <DetailField
                  icon={CalendarDays}
                  label="Enrollment Date"
                  value={formatDate(student.enrollmentDate)}
                />
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                      Status
                    </p>
                    <div className="mt-1">
                      <StatusBadge
                        variant={student.isActive ? "active" : "inactive"}
                        label={student.isActive ? "Active" : "Inactive"}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Principal ID */}
          <Card className="border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                System Information
              </CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
                    Student ID
                  </p>
                  <p className="font-mono text-sm text-foreground bg-muted/40 px-3 py-2 rounded-lg">
                    {student.id.toString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
                    Principal ID (Internet Identity)
                  </p>
                  <p className="font-mono text-xs text-muted-foreground bg-muted/40 px-3 py-2 rounded-lg break-all">
                    {student.userId.toString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Student"
        description="Are you sure you want to permanently delete this student record? All associated data will be removed."
        confirmLabel="Delete Student"
        onConfirm={handleDelete}
        loading={deleteStudentMutation.isPending}
        variant="destructive"
      />

      {/* Edit dialog */}
      <Dialog open={editOpen && !!student} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
          </DialogHeader>
          <div className="py-2">
            <Pencil className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground mb-5">
              Use the student list to edit this record. The edit form is
              available via the edit button in the table.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setEditOpen(false)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setEditOpen(false);
                  navigate({ to: "/admin/students" });
                }}
              >
                Go to Students List
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
