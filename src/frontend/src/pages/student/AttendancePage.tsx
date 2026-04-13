import { CalendarCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Skeleton } from "../../components/ui/skeleton";
import { useMyAttendance } from "../../hooks/useAttendance";
import { StudentLayout } from "../../layouts/StudentLayout";
import { cn } from "../../lib/utils";
import { AttendanceStatus } from "../../types";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CALENDAR_SKELETON_KEYS = [
  "cs01",
  "cs02",
  "cs03",
  "cs04",
  "cs05",
  "cs06",
  "cs07",
  "cs08",
  "cs09",
  "cs10",
  "cs11",
  "cs12",
  "cs13",
  "cs14",
  "cs15",
  "cs16",
  "cs17",
  "cs18",
  "cs19",
  "cs20",
  "cs21",
  "cs22",
  "cs23",
  "cs24",
  "cs25",
  "cs26",
  "cs27",
  "cs28",
  "cs29",
  "cs30",
  "cs31",
  "cs32",
  "cs33",
  "cs34",
  "cs35",
];

const EMPTY_OFFSET_KEYS = ["eo0", "eo1", "eo2", "eo3", "eo4", "eo5", "eo6"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function formatMonthKey(year: number, month: number) {
  const mm = String(month + 1).padStart(2, "0");
  return `${year}-${mm}`;
}

export default function StudentAttendancePage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  // Fetch entire attendance history, filter client-side
  const { data: allAttendance = [], isLoading } = useMyAttendance();

  // Filter to selected month
  const monthKey = formatMonthKey(year, month);
  const monthAttendance = allAttendance.filter((a) =>
    a.date.startsWith(monthKey),
  );

  const totalDays = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const presentDays = monthAttendance.filter(
    (a) => a.status === AttendanceStatus.present,
  ).length;
  const absentDays = monthAttendance.filter(
    (a) => a.status === AttendanceStatus.absent,
  ).length;
  const lateDays = monthAttendance.filter(
    (a) => a.status === AttendanceStatus.late,
  ).length;
  const recordedDays = monthAttendance.length;
  const attendancePct =
    recordedDays > 0 ? ((presentDays / recordedDays) * 100).toFixed(1) : "0.0";

  // Build a lookup map: day number → status
  const statusMap: Record<number, AttendanceStatus> = {};
  for (const a of monthAttendance) {
    const day = new Date(a.date).getDate();
    statusMap[day] = a.status;
  }

  function prevMonth() {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else setMonth((m) => m - 1);
  }

  function nextMonth() {
    const now = new Date();
    if (
      year > now.getFullYear() ||
      (year === now.getFullYear() && month >= now.getMonth())
    )
      return;
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else setMonth((m) => m + 1);
  }

  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth();
  const isAtFuture =
    year > today.getFullYear() ||
    (year === today.getFullYear() && month >= today.getMonth());

  function dayCellStyle(status: AttendanceStatus | undefined, day: number) {
    const isFuture = new Date(year, month, day) > today;
    if (isFuture) return "bg-muted/20 text-muted-foreground/40";
    if (!status) return "bg-muted/30 text-muted-foreground";
    if (status === AttendanceStatus.present)
      return "bg-accent/15 text-accent font-semibold";
    if (status === AttendanceStatus.absent)
      return "bg-destructive/15 text-destructive font-semibold";
    if (status === AttendanceStatus.late)
      return "bg-yellow-100 text-yellow-800 font-semibold";
    return "bg-muted/30 text-muted-foreground";
  }

  return (
    <StudentLayout pageTitle="My Attendance">
      <PageHeader
        title="My Attendance"
        subtitle="Track your daily attendance record"
        breadcrumb={["Student", "Attendance"]}
      />

      {/* Month Picker */}
      <div className="flex items-center gap-3 mb-6">
        <button
          type="button"
          onClick={prevMonth}
          className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 text-center">
          <span className="text-base font-semibold text-foreground font-display">
            {MONTH_NAMES[month]} {year}
          </span>
        </div>
        <button
          type="button"
          onClick={nextMonth}
          disabled={isAtFuture}
          className="p-2 rounded-lg border border-border hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Summary Cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {["s1", "s2", "s3", "s4"].map((k) => (
            <Skeleton key={k} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Days in Month"
            value={totalDays}
            icon={<CalendarCheck className="w-5 h-5" />}
            variant="default"
          />
          <StatCard
            title="Days Present"
            value={presentDays}
            icon={<CalendarCheck className="w-5 h-5" />}
            variant="success"
          />
          <StatCard
            title="Days Absent"
            value={absentDays}
            icon={<CalendarCheck className="w-5 h-5" />}
            variant="danger"
          />
          <StatCard
            title="Attendance %"
            value={`${attendancePct}%`}
            icon={<CalendarCheck className="w-5 h-5" />}
            variant={Number(attendancePct) >= 75 ? "primary" : "warning"}
          />
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4 text-xs flex-wrap">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-accent/30 inline-block" />
          Present
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-destructive/30 inline-block" />
          Absent
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-yellow-200 inline-block" />
          Late
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-muted inline-block" />
          No Record
        </span>
        {lateDays > 0 && (
          <span className="ml-auto text-muted-foreground">
            Late: <strong className="text-foreground">{lateDays}</strong> day
            {lateDays !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Calendar Grid */}
      <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAY_LABELS.map((d) => (
            <div
              key={d}
              className="text-center text-xs font-semibold text-muted-foreground py-1"
            >
              {d}
            </div>
          ))}
        </div>
        {isLoading ? (
          <div className="grid grid-cols-7 gap-1">
            {CALENDAR_SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-10 rounded-md" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for first day offset */}
            {EMPTY_OFFSET_KEYS.slice(0, firstDay).map((k) => (
              <div key={k} />
            ))}
            {/* Day cells */}
            {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
              const status = statusMap[day];
              const isToday = isCurrentMonth && day === today.getDate();
              return (
                <div
                  key={`day-${day}`}
                  data-ocid={`attendance-day-${day}`}
                  className={cn(
                    "relative flex flex-col items-center justify-center rounded-md h-10 text-sm transition-colors",
                    dayCellStyle(status, day),
                    isToday && "ring-2 ring-primary ring-offset-1",
                  )}
                  title={status ? `${status}` : "No record"}
                >
                  <span>{day}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Month Summary List (for screen readers / accessibility) */}
      {!isLoading && monthAttendance.length > 0 && (
        <div className="mt-6 bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <h3 className="font-semibold text-sm text-foreground">
              Attendance Log — {MONTH_NAMES[month]} {year}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="py-2 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Date
                  </th>
                  <th className="py-2 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Day
                  </th>
                  <th className="py-2 px-4 text-center text-xs font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {monthAttendance
                  .sort((a, b) => a.date.localeCompare(b.date))
                  .map((a) => {
                    const d = new Date(a.date);
                    return (
                      <tr
                        key={a.id.toString()}
                        data-ocid={`attendance-row-${a.id}`}
                        className="border-b border-border last:border-0 hover:bg-muted/20"
                      >
                        <td className="py-2.5 px-4 font-medium text-foreground">
                          {d.toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="py-2.5 px-4 text-muted-foreground text-xs">
                          {d.toLocaleDateString("en-IN", { weekday: "long" })}
                        </td>
                        <td className="py-2.5 px-4 text-center">
                          <StatusBadge
                            variant={
                              a.status === AttendanceStatus.present
                                ? "present"
                                : a.status === AttendanceStatus.absent
                                  ? "absent"
                                  : "late"
                            }
                            label={String(a.status)}
                          />
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </StudentLayout>
  );
}
