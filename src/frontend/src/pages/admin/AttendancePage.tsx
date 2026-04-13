import { BarChart3, CalendarCheck, Clock, UserX, Users } from "lucide-react";
import { useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Skeleton } from "../../components/ui/skeleton";
import { useAttendanceByDate } from "../../hooks/useAttendance";
import { useClasses, useSections } from "../../hooks/useClasses";
import { AdminLayout } from "../../layouts/AdminLayout";
import { formatPercent, todayISO } from "../../lib/utils";
import type {
  Attendance,
  AttendanceStatus,
  ClassId,
  SectionId,
} from "../../types";

// ─── Summary cards skeleton ───────────────────────────────────────────────────

function SummaryCardsSkeleton() {
  const keys = ["total", "present", "absent", "pct"];
  return (
    <div className="data-grid">
      {keys.map((k) => (
        <div
          key={k}
          className="bg-card rounded-xl border border-border p-5 flex flex-col gap-3"
        >
          <div className="flex items-start justify-between">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-24" />
        </div>
      ))}
    </div>
  );
}

// ─── Attendance stats ─────────────────────────────────────────────────────────

interface AttendanceSummary {
  total: number;
  present: number;
  absent: number;
  late: number;
  percentage: number;
}

function computeSummary(records: Attendance[]): AttendanceSummary {
  const total = records.length;
  const present = records.filter((r) => r.status === "present").length;
  const absent = records.filter((r) => r.status === "absent").length;
  const late = records.filter((r) => r.status === "late").length;
  const percentage = total > 0 ? ((present + late) / total) * 100 : 0;
  return { total, present, absent, late, percentage };
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function AttendancePage() {
  const [date, setDate] = useState(todayISO());
  const [classId, setClassId] = useState<ClassId | null>(null);
  const [sectionId, setSectionId] = useState<SectionId | null>(null);

  const { data: classes = [] } = useClasses();
  const { data: sections = [] } = useSections(classId ?? undefined);
  const {
    data: attendance = [],
    isLoading,
    isFetching,
  } = useAttendanceByDate(classId, sectionId, date);

  const summary = computeSummary(attendance);
  const isFiltered = !!classId && !!sectionId && !!date;
  const showLoading = (isLoading || isFetching) && isFiltered;

  const columns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (v: unknown) => (
        <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
          #{String(v)}
        </span>
      ),
    },
    { key: "date", header: "Date" },
    {
      key: "status",
      header: "Status",
      render: (v: unknown) => {
        const s = v as AttendanceStatus;
        const map: Record<string, "present" | "absent" | "late"> = {
          present: "present",
          absent: "absent",
          late: "late",
        };
        return (
          <StatusBadge
            variant={map[s as string] ?? "default"}
            label={String(s).charAt(0).toUpperCase() + String(s).slice(1)}
          />
        );
      },
    },
  ];

  return (
    <AdminLayout pageTitle="Attendance">
      <PageHeader
        title="Attendance"
        subtitle="View and analyze daily attendance records"
        breadcrumb={["Admin", "Attendance"]}
      />

      {/* Filter bar */}
      <div
        className="flex flex-wrap items-end gap-3 mb-6 p-4 bg-card border border-border rounded-xl"
        data-ocid="attendance-filters"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="att-date"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
          >
            Date
          </label>
          <input
            id="att-date"
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
            data-ocid="attendance-date-picker"
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex flex-col gap-1.5 min-w-[160px]">
          <label
            htmlFor="att-class"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
          >
            Class
          </label>
          <select
            id="att-class"
            value={classId?.toString() ?? ""}
            onChange={(e) => {
              setClassId(e.target.value ? BigInt(e.target.value) : null);
              setSectionId(null);
            }}
            data-ocid="attendance-class-select"
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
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
          <div className="flex flex-col gap-1.5 min-w-[160px]">
            <label
              htmlFor="att-section"
              className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Section
            </label>
            <select
              id="att-section"
              value={sectionId?.toString() ?? ""}
              onChange={(e) =>
                setSectionId(e.target.value ? BigInt(e.target.value) : null)
              }
              data-ocid="attendance-section-select"
              className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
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

      {/* Summary cards */}
      {showLoading ? (
        <SummaryCardsSkeleton />
      ) : isFiltered ? (
        <div className="data-grid mb-6">
          <StatCard
            title="Total Students"
            value={summary.total}
            icon={<Users className="w-5 h-5" />}
            variant="primary"
            subtitle="Enrolled in selected class/section"
          />
          <StatCard
            title="Present"
            value={summary.present}
            icon={<CalendarCheck className="w-5 h-5" />}
            variant="success"
            subtitle={`${summary.total > 0 ? formatPercent((summary.present / summary.total) * 100) : "0%"} of total`}
          />
          <StatCard
            title="Absent"
            value={summary.absent}
            icon={<UserX className="w-5 h-5" />}
            variant="danger"
            subtitle={`${summary.total > 0 ? formatPercent((summary.absent / summary.total) * 100) : "0%"} of total`}
          />
          <StatCard
            title="Attendance %"
            value={`${summary.percentage.toFixed(1)}%`}
            icon={<BarChart3 className="w-5 h-5" />}
            variant={summary.percentage >= 75 ? "success" : "warning"}
            subtitle={`${summary.late} late arrival${summary.late !== 1 ? "s" : ""}`}
          />
        </div>
      ) : (
        <div className="data-grid mb-6">
          {(
            [
              { key: "total", label: "Total Students" },
              { key: "present", label: "Present" },
              { key: "absent", label: "Absent" },
              { key: "pct", label: "Attendance %" },
            ] as const
          ).map(({ key, label }) => (
            <div
              key={key}
              className="bg-card rounded-xl border border-border p-5 flex flex-col gap-2"
            >
              <span className="text-sm text-muted-foreground">{label}</span>
              <span className="text-2xl font-bold text-muted-foreground/40 font-display">
                —
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Attendance table */}
      {!isFiltered ? (
        <EmptyState
          icon={<Clock className="w-8 h-8" />}
          title="Select filters to view attendance"
          description="Choose a date, class, and section to view attendance records for that day."
        />
      ) : showLoading ? (
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <div className="border-b border-border bg-muted/40 px-4 py-3 flex gap-8">
            {["Student ID", "Date", "Status"].map((h) => (
              <Skeleton key={h} className="h-4 w-20" />
            ))}
          </div>
          {(["r1", "r2", "r3", "r4", "r5", "r6"] as const).map((rk) => (
            <div
              key={rk}
              className="px-4 py-3 border-b border-border last:border-0 flex gap-8"
            >
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-16 rounded-md" />
            </div>
          ))}
        </div>
      ) : (
        <DataTable<Attendance>
          columns={columns}
          data={attendance}
          loading={false}
          rowKey={(row) => row.id.toString()}
          emptyMessage="No attendance records found for the selected date, class, and section."
        />
      )}
    </AdminLayout>
  );
}
