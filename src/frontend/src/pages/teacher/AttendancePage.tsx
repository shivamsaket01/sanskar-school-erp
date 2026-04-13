import { CalendarCheck, CheckCircle2, Clock, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/ui/skeleton";
import {
  useAttendanceByDate,
  useMarkAttendance,
} from "../../hooks/useAttendance";
import { useClasses, useSections } from "../../hooks/useClasses";
import { useStudents } from "../../hooks/useStudents";
import { useListUsers } from "../../hooks/useUserProfile";
import { TeacherLayout } from "../../layouts/TeacherLayout";
import { cn, todayISO } from "../../lib/utils";
import { AttendanceStatus } from "../../types";
import type { ClassId, SectionId } from "../../types";

type StudentStatus = "present" | "absent" | "late";

interface StudentRow {
  studentId: bigint;
  name: string;
  rollNumber: string;
  status: StudentStatus;
}

const STATUS_OPTIONS: {
  value: StudentStatus;
  label: string;
  icon: React.ReactNode;
  style: string;
}[] = [
  {
    value: "present",
    label: "Present",
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    style: "bg-accent/15 text-accent border-accent/30 hover:bg-accent/25",
  },
  {
    value: "absent",
    label: "Absent",
    icon: <XCircle className="w-3.5 h-3.5" />,
    style:
      "bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/25",
  },
  {
    value: "late",
    label: "Late",
    icon: <Clock className="w-3.5 h-3.5" />,
    style: "bg-yellow-50 text-yellow-700 border-yellow-300 hover:bg-yellow-100",
  },
];

function StatusToggle({
  value,
  onChange,
  disabled,
}: {
  value: StudentStatus;
  onChange: (v: StudentStatus) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex gap-1">
      {STATUS_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          disabled={disabled}
          onClick={() => onChange(opt.value)}
          data-ocid={`status-toggle-${opt.value}`}
          className={cn(
            "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold border transition-smooth",
            value === opt.value
              ? opt.style
              : "bg-muted/50 text-muted-foreground border-border hover:bg-muted",
            disabled && "opacity-50 cursor-not-allowed",
          )}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function TeacherAttendancePage() {
  const [date, setDate] = useState(todayISO());
  const [classId, setClassId] = useState<ClassId | null>(null);
  const [sectionId, setSectionId] = useState<SectionId | null>(null);
  const [rows, setRows] = useState<StudentRow[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: classes = [], isLoading: classesLoading } = useClasses();
  const { data: sections = [] } = useSections(classId ?? undefined);
  const { data: studentsResp, isLoading: studentsLoading } = useStudents(
    classId && sectionId
      ? { classId, sectionId }
      : { classId: classId ?? undefined },
    1n,
    100n,
  );
  const students = studentsResp?.students ?? [];
  const { data: users = [] } = useListUsers();

  const userMap = useMemo(() => {
    const m = new Map<string, { name: string; email: string }>();
    for (const u of users) {
      m.set(u.principalId.toString(), { name: u.name, email: u.email });
    }
    return m;
  }, [users]);

  const { data: existingAttendance = [], isLoading: attendanceLoading } =
    useAttendanceByDate(classId, sectionId, date);

  const markAttendance = useMarkAttendance();

  // Build rows whenever student list or existing attendance changes
  useEffect(() => {
    if (!classId || !sectionId) {
      setRows([]);
      return;
    }
    const attendanceMap = new Map(
      existingAttendance.map((a) => [
        a.studentId.toString(),
        a.status as StudentStatus,
      ]),
    );
    const newRows: StudentRow[] = students.map((s) => ({
      studentId: s.id,
      name: userMap.get(s.userId.toString())?.name ?? s.rollNumber,
      rollNumber: s.rollNumber,
      status: attendanceMap.get(s.id.toString()) ?? "present",
    }));
    setRows(newRows);
  }, [students, existingAttendance, classId, sectionId, userMap]);

  const alreadyMarked = existingAttendance.length > 0;
  const presentCount = rows.filter((r) => r.status === "present").length;
  const absentCount = rows.filter((r) => r.status === "absent").length;
  const lateCount = rows.filter((r) => r.status === "late").length;

  const isReady = !!classId && !!sectionId && rows.length > 0;

  function handleStatusChange(studentId: bigint, status: StudentStatus) {
    setRows((prev) =>
      prev.map((r) => (r.studentId === studentId ? { ...r, status } : r)),
    );
  }

  function handleSelectAll(status: StudentStatus) {
    setRows((prev) => prev.map((r) => ({ ...r, status })));
  }

  async function handleSubmit() {
    if (!classId || !sectionId) return;
    setIsSubmitting(true);
    let failed = 0;
    for (const row of rows) {
      try {
        const statusMap: Record<StudentStatus, AttendanceStatus> = {
          present: AttendanceStatus.present,
          absent: AttendanceStatus.absent,
          late: AttendanceStatus.late,
        };
        await markAttendance.mutateAsync({
          studentId: row.studentId,
          classId,
          sectionId,
          date,
          status: statusMap[row.status],
        });
      } catch {
        failed++;
      }
    }
    setIsSubmitting(false);
    if (failed === 0) {
      toast.success("Attendance submitted successfully!", {
        description: `${rows.length} students processed for ${date}`,
      });
    } else {
      toast.error(`${failed} entries failed to submit`, {
        description: "Some attendance records may already exist",
      });
    }
  }

  const isLoading = studentsLoading || attendanceLoading;

  return (
    <TeacherLayout pageTitle="Mark Attendance">
      <PageHeader
        title="Mark Attendance"
        subtitle="Record daily student attendance for your classes"
        breadcrumb={["Teacher", "Attendance"]}
      />

      {/* Filters */}
      <div className="bg-card border border-border rounded-xl p-5 mb-5">
        <h3 className="font-semibold text-foreground mb-4 text-sm">
          Select Class &amp; Date
        </h3>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="attendance-date"
              className="text-xs text-muted-foreground font-medium"
            >
              Date
            </label>
            <input
              id="attendance-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              data-ocid="attendance-date-picker"
              className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="attendance-class"
              className="text-xs text-muted-foreground font-medium"
            >
              Class
            </label>
            <select
              id="attendance-class"
              value={classId?.toString() ?? ""}
              onChange={(e) => {
                setClassId(e.target.value ? BigInt(e.target.value) : null);
                setSectionId(null);
                setRows([]);
              }}
              data-ocid="attendance-class-select"
              disabled={classesLoading}
              className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]"
            >
              <option value="">Select Class</option>
              {classes.map((c) => (
                <option key={c.id.toString()} value={c.id.toString()}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          {classId && (
            <div className="flex flex-col gap-1">
              <label
                htmlFor="attendance-section"
                className="text-xs text-muted-foreground font-medium"
              >
                Section
              </label>
              <select
                id="attendance-section"
                value={sectionId?.toString() ?? ""}
                onChange={(e) =>
                  setSectionId(e.target.value ? BigInt(e.target.value) : null)
                }
                data-ocid="attendance-section-select"
                className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]"
              >
                <option value="">Select Section</option>
                {sections.map((s) => (
                  <option key={s.id.toString()} value={s.id.toString()}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Summary Bar */}
      {isReady && (
        <div className="flex items-center gap-4 mb-4">
          <div className="flex gap-3 flex-1">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              <CheckCircle2 className="w-4 h-4" />
              {presentCount} Present
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-destructive">
              <XCircle className="w-4 h-4" />
              {absentCount} Absent
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-yellow-700">
              <Clock className="w-4 h-4" />
              {lateCount} Late
            </span>
          </div>
          {alreadyMarked && (
            <StatusBadge variant="info" label="Already Marked" />
          )}
        </div>
      )}

      {/* Student Table */}
      {!classId || !sectionId ? (
        <div className="bg-card border border-border rounded-xl">
          <EmptyState
            icon={<CalendarCheck className="w-8 h-8" />}
            title="Select class and section"
            description="Choose a class and section above to load the student list"
          />
        </div>
      ) : isLoading ? (
        <div className="bg-card border border-border rounded-xl p-5 space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="bg-card border border-border rounded-xl">
          <EmptyState
            icon={<CalendarCheck className="w-8 h-8" />}
            title="No students found"
            description="No students enrolled in this class/section"
          />
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {/* Bulk actions */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-muted/30">
            <span className="text-xs text-muted-foreground mr-2">
              Mark all:
            </span>
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectAll(opt.value)}
                data-ocid={`bulk-${opt.value}`}
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold border transition-smooth",
                  opt.style,
                )}
              >
                {opt.icon}
                All {opt.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    #
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Student Name
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Roll No.
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row, idx) => (
                  <tr
                    key={row.studentId.toString()}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid="student-attendance-row"
                  >
                    <td className="px-5 py-3.5 text-muted-foreground text-xs">
                      {idx + 1}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground text-xs font-mono">
                      {row.rollNumber}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusToggle
                        value={row.status}
                        onChange={(s) => handleStatusChange(row.studentId, s)}
                        disabled={isSubmitting}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between px-5 py-4 border-t border-border bg-muted/20">
            <p className="text-sm text-muted-foreground">
              {rows.length} students · {date}
            </p>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !isReady}
              data-ocid="submit-attendance-btn"
              className="bg-primary text-primary-foreground"
            >
              {isSubmitting
                ? "Submitting..."
                : alreadyMarked
                  ? "Update Attendance"
                  : "Submit Attendance"}
            </Button>
          </div>
        </div>
      )}
    </TeacherLayout>
  );
}
