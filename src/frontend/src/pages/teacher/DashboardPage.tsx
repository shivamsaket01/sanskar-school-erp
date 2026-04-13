import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  ClipboardList,
  PenLine,
  Users,
} from "lucide-react";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/ui/skeleton";
import { useAttendanceByDate } from "../../hooks/useAttendance";
import { useClasses } from "../../hooks/useClasses";
import { useExams } from "../../hooks/useExams";
import { useNoticesByRole } from "../../hooks/useNotices";
import { useMyTeacherProfile } from "../../hooks/useTeachers";
import { useUserProfile } from "../../hooks/useUserProfile";
import { TeacherLayout } from "../../layouts/TeacherLayout";
import { cn, formatDate, formatDateStr, todayISO } from "../../lib/utils";
import type { Exam } from "../../types";

function UpcomingExamsTable({ exams }: { exams: Exam[] }) {
  const today = new Date();
  const upcoming = exams
    .filter((e) => {
      const examDate = new Date(e.examDate);
      const diff = (examDate.getTime() - today.getTime()) / 86_400_000;
      return diff >= 0 && diff <= 7;
    })
    .sort((a, b) => a.examDate.localeCompare(b.examDate))
    .slice(0, 5);

  if (upcoming.length === 0) {
    return (
      <EmptyState
        icon={<CalendarCheck className="w-8 h-8" />}
        title="No upcoming exams"
        description="No exams scheduled for the next 7 days"
      />
    );
  }

  return (
    <div className="divide-y divide-border">
      {upcoming.map((exam) => (
        <div
          key={exam.id.toString()}
          className="flex items-center gap-4 py-3 px-1"
          data-ocid="upcoming-exam-row"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-foreground truncate">
              {exam.name}
            </p>
            <p className="text-xs text-muted-foreground">{exam.subject}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-sm font-semibold text-foreground">
              {formatDateStr(exam.examDate)}
            </p>
            <p className="text-xs text-muted-foreground">
              {Number(exam.totalMarks)} marks
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function RecentAttendanceRows({
  classId,
  date,
}: {
  classId: bigint | null;
  date: string;
}) {
  const { data: attendance = [], isLoading } = useAttendanceByDate(
    classId,
    null,
    date,
  );

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-10 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  const presentCount = attendance.filter((a) => a.status === "present").length;
  const total = attendance.length;

  if (total === 0) return null;

  return (
    <div
      className="flex items-center gap-4 py-3 px-1 border-b border-border last:border-0"
      data-ocid="recent-attendance-row"
    >
      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
        <ClipboardList className="w-5 h-5 text-accent" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-foreground">{date}</p>
        <p className="text-xs text-muted-foreground">Today's attendance</p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-semibold text-accent">
          {presentCount}/{total}
        </p>
        <p className="text-xs text-muted-foreground">Present</p>
      </div>
    </div>
  );
}

function QuickActionCard({
  icon,
  label,
  description,
  href,
  variant,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  href: string;
  variant: "primary" | "success" | "warning";
}) {
  const navigate = useNavigate();
  const styles = {
    primary: "border-primary/20 bg-primary/5 hover:bg-primary/10",
    success: "border-accent/20 bg-accent/5 hover:bg-accent/10",
    warning: "border-yellow-500/20 bg-yellow-50/50 hover:bg-yellow-50",
  };
  const iconStyles = {
    primary: "bg-primary/10 text-primary",
    success: "bg-accent/10 text-accent",
    warning: "bg-yellow-100 text-yellow-700",
  };

  return (
    <button
      type="button"
      data-ocid={`quick-action-${label.toLowerCase().replace(/ /g, "-")}`}
      onClick={() => navigate({ to: href })}
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl border text-left transition-smooth w-full",
        styles[variant],
      )}
    >
      <div
        className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
          iconStyles[variant],
        )}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
    </button>
  );
}

export default function TeacherDashboardPage() {
  const { data: profile } = useUserProfile();
  const { data: teacher, isLoading: teacherLoading } = useMyTeacherProfile();
  const { data: notices = [] } = useNoticesByRole();
  const { data: exams = [], isLoading: examsLoading } = useExams();
  const { data: classes = [] } = useClasses();
  const today = todayISO();

  const assignedClassIds = teacher?.assignedClasses ?? [];
  const firstClassId = assignedClassIds.length > 0 ? assignedClassIds[0] : null;

  return (
    <TeacherLayout pageTitle="Dashboard">
      <PageHeader
        title={`Welcome, ${profile?.name ?? "Teacher"}!`}
        subtitle={new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
        breadcrumb={["Teacher", "Dashboard"]}
      />

      {/* Stats Row */}
      <div className="data-grid mb-6">
        {teacherLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </>
        ) : (
          <>
            <StatCard
              title="Employee ID"
              value={teacher?.employeeId ?? "—"}
              icon={<Users className="w-5 h-5" />}
              variant="primary"
              subtitle={teacher?.qualification ?? "Teacher"}
            />
            <StatCard
              title="Subjects"
              value={teacher?.subjects.length ?? 0}
              icon={<BookOpen className="w-5 h-5" />}
              variant="default"
              subtitle={
                teacher?.subjects.slice(0, 2).join(", ") || "None assigned"
              }
            />
            <StatCard
              title="Assigned Classes"
              value={teacher?.assignedClasses.length ?? 0}
              icon={<Users className="w-5 h-5" />}
              variant="success"
              subtitle="Active classes"
            />
            <StatCard
              title="Active Notices"
              value={notices.length}
              icon={<Bell className="w-5 h-5" />}
              variant="warning"
              subtitle="Announcements"
            />
          </>
        )}
      </div>

      {/* Teacher Profile Card */}
      {teacher && (
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Users className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground font-display">
                {profile?.name ?? "Teacher"}
              </h3>
              <p className="text-sm text-muted-foreground">
                Emp ID: {teacher.employeeId} · {teacher.qualification}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {teacher.subjects.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {teacher.assignedClasses.map((cId) => {
                  const cls = classes.find((c) => c.id === cId);
                  return cls ? (
                    <span
                      key={cId.toString()}
                      className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-secondary/20 text-foreground border border-border"
                    >
                      {cls.name}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Exams */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">
              Upcoming Exams (Next 7 Days)
            </h3>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
              {
                exams.filter((e) => {
                  const diff =
                    (new Date(e.examDate).getTime() - Date.now()) / 86_400_000;
                  return diff >= 0 && diff <= 7;
                }).length
              }{" "}
              exams
            </span>
          </div>
          {examsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-14 rounded-lg" />
              ))}
            </div>
          ) : (
            <UpcomingExamsTable exams={exams} />
          )}
        </div>

        {/* Sidebar: Quick Actions + Recent Activity */}
        <div className="space-y-5">
          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <QuickActionCard
                icon={<CalendarCheck className="w-5 h-5" />}
                label="Mark Attendance"
                description="Record today's attendance"
                href="/teacher/attendance"
                variant="primary"
              />
              <QuickActionCard
                icon={<PenLine className="w-5 h-5" />}
                label="Enter Marks"
                description="Update exam results"
                href="/teacher/marks"
                variant="success"
              />
              <QuickActionCard
                icon={<Bell className="w-5 h-5" />}
                label="View Notices"
                description="Check announcements"
                href="/teacher/notices"
                variant="warning"
              />
            </div>
          </div>

          {/* Today's Attendance Summary */}
          {firstClassId && (
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-3">
                Today's Summary
              </h3>
              <RecentAttendanceRows classId={firstClassId} date={today} />
            </div>
          )}
        </div>
      </div>

      {/* Recent Notices */}
      {notices.length > 0 && (
        <div className="mt-6 bg-muted/30 border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Recent Notices</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {}}
              className="text-xs text-muted-foreground"
            >
              View all
            </Button>
          </div>
          <div className="space-y-2">
            {notices.slice(0, 4).map((notice) => (
              <div
                key={notice.id.toString()}
                className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border"
                data-ocid="notice-row"
              >
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Bell className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">
                    {notice.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {notice.content}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(notice.publishDate)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </TeacherLayout>
  );
}
