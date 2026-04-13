import { Link } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Clock,
  DollarSign,
  GraduationCap,
  Trophy,
} from "lucide-react";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Skeleton } from "../../components/ui/skeleton";
import { useMyAttendance } from "../../hooks/useAttendance";
import { useExams, useMyResults } from "../../hooks/useExams";
import { useMyFeeStatus } from "../../hooks/useFees";
import { useNoticesByRole, useUnreadCount } from "../../hooks/useNotices";
import { useMyStudentProfile } from "../../hooks/useStudents";
import { useUserProfile } from "../../hooks/useUserProfile";
import { StudentLayout } from "../../layouts/StudentLayout";
import { formatDate, formatDateStr, formatPercent } from "../../lib/utils";
import { cn } from "../../lib/utils";
import { AttendanceStatus, PaymentStatus } from "../../types";
import type { ExamResult } from "../../types";
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e"];

function TableSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {SKELETON_KEYS.slice(0, rows).map((k) => (
        <Skeleton key={k} className="h-10 w-full rounded-lg" />
      ))}
    </div>
  );
}

function gradeColor(grade: string) {
  if (!grade) return "";
  const g = grade.toUpperCase();
  if (g === "A+" || g === "A") return "text-accent";
  if (g === "B" || g === "B+") return "text-primary";
  if (g === "C" || g === "C+") return "text-yellow-600";
  return "text-destructive";
}

export default function StudentDashboardPage() {
  const { data: profile } = useUserProfile();
  const { data: studentProfile, isLoading: profileLoading } =
    useMyStudentProfile();
  const { data: attendance = [], isLoading: attendanceLoading } =
    useMyAttendance();
  const { data: results = [], isLoading: resultsLoading } = useMyResults();
  const { data: feeStatuses = [], isLoading: feesLoading } = useMyFeeStatus();
  const { data: notices = [], isLoading: noticesLoading } = useNoticesByRole();
  const { data: unreadCount } = useUnreadCount();
  const { data: exams = [], isLoading: examsLoading } = useExams(
    studentProfile?.classId ?? undefined,
  );

  const presentCount = attendance.filter(
    (a) => a.status === AttendanceStatus.present,
  ).length;
  const attendancePct =
    attendance.length > 0 ? (presentCount / attendance.length) * 100 : 0;

  const totalFeesDue = feeStatuses.reduce(
    (sum, f) => sum + f.feeStructure.amount,
    0,
  );
  const pendingBalance = feeStatuses.reduce((sum, f) => sum + f.balance, 0);
  const hasPending = feeStatuses.some(
    (f) =>
      f.status === PaymentStatus.pending || f.status === PaymentStatus.partial,
  );

  const recentResults = [...results]
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 5);

  // Upcoming exams: next 7 days
  const today = new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const upcomingExams = exams
    .filter((e) => {
      const d = new Date(e.examDate);
      return d >= today && d <= nextWeek;
    })
    .sort(
      (a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime(),
    );

  const unread = Number(unreadCount ?? 0n);

  return (
    <StudentLayout pageTitle="Dashboard">
      {/* Welcome header */}
      <div className="bg-card border border-border rounded-2xl p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <GraduationCap className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground font-display">
              Welcome back, {profile?.name ?? "Student"}!
            </h1>
            {profileLoading ? (
              <Skeleton className="h-4 w-48 mt-1" />
            ) : studentProfile ? (
              <p className="text-sm text-muted-foreground mt-0.5">
                Roll No:{" "}
                <span className="font-semibold text-foreground">
                  {studentProfile.rollNumber}
                </span>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground mt-0.5">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            )}
          </div>
        </div>
        <div className="text-sm text-muted-foreground bg-muted/40 px-4 py-2 rounded-lg shrink-0">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      <PageHeader
        title="My Dashboard"
        subtitle="Your academic snapshot"
        breadcrumb={["Student", "Dashboard"]}
      />

      {/* Stat Cards */}
      <div className="data-grid mb-6">
        <StatCard
          title="Attendance Rate"
          value={attendanceLoading ? "—" : formatPercent(attendancePct)}
          icon={<CalendarCheck className="w-5 h-5" />}
          variant="primary"
          subtitle={
            attendanceLoading
              ? "Loading..."
              : `${presentCount} of ${attendance.length} days present`
          }
        />
        <StatCard
          title="Fee Status"
          value={feesLoading ? "—" : hasPending ? "Pending" : "Paid"}
          icon={<DollarSign className="w-5 h-5" />}
          variant={feesLoading ? "default" : hasPending ? "danger" : "success"}
          subtitle={
            feesLoading
              ? "Loading..."
              : hasPending
                ? `₹${pendingBalance.toLocaleString("en-IN")} outstanding`
                : "All fees cleared"
          }
        />
        <StatCard
          title="Pending Fees"
          value={
            feesLoading ? "—" : `₹${pendingBalance.toLocaleString("en-IN")}`
          }
          icon={<BookOpen className="w-5 h-5" />}
          variant={
            feesLoading ? "default" : pendingBalance > 0 ? "warning" : "success"
          }
          subtitle={
            feesLoading
              ? "Loading..."
              : `of ₹${totalFeesDue.toLocaleString("en-IN")} total`
          }
        />
        <StatCard
          title="Unread Notices"
          value={String(unread)}
          icon={<Bell className="w-5 h-5" />}
          variant={unread > 0 ? "warning" : "default"}
          subtitle={
            unread > 0 ? "Click Notices to read" : "You're all caught up"
          }
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Recent Exam Results */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Trophy className="w-4 h-4 text-primary" />
              Recent Results
            </h3>
            <Link
              to="/student/results"
              data-ocid="view-all-results"
              className="text-xs text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
          {resultsLoading ? (
            <TableSkeleton rows={5} />
          ) : recentResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-center">
              <Trophy className="w-8 h-8 text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                No exam results yet
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2 pr-3 text-left text-xs font-semibold text-muted-foreground">
                      Exam
                    </th>
                    <th className="py-2 pr-3 text-left text-xs font-semibold text-muted-foreground">
                      Date
                    </th>
                    <th className="py-2 pr-3 text-right text-xs font-semibold text-muted-foreground">
                      Marks
                    </th>
                    <th className="py-2 pr-3 text-center text-xs font-semibold text-muted-foreground">
                      Grade
                    </th>
                    <th className="py-2 text-center text-xs font-semibold text-muted-foreground">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentResults.map((r: ExamResult) => {
                    const examInfo = exams.find((e) => e.id === r.examId);
                    const passed = r.percentage >= 35;
                    return (
                      <tr
                        key={r.id.toString()}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                      >
                        <td className="py-2.5 pr-3 font-medium text-foreground">
                          {examInfo?.name ?? `Exam #${r.examId}`}
                        </td>
                        <td className="py-2.5 pr-3 text-muted-foreground text-xs">
                          {examInfo
                            ? formatDateStr(examInfo.examDate)
                            : formatDate(r.createdAt)}
                        </td>
                        <td className="py-2.5 pr-3 text-right font-mono text-xs">
                          {r.marksObtained}/
                          {examInfo ? Number(examInfo.totalMarks) : "—"}
                        </td>
                        <td
                          className={cn(
                            "py-2.5 pr-3 text-center font-bold text-sm",
                            gradeColor(r.grade),
                          )}
                        >
                          {r.grade}
                        </td>
                        <td className="py-2.5 text-center">
                          <StatusBadge
                            variant={passed ? "success" : "danger"}
                            label={passed ? "Pass" : "Fail"}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Upcoming Exams */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              Upcoming Exams
              <span className="text-xs text-muted-foreground font-normal">
                (next 7 days)
              </span>
            </h3>
          </div>
          {examsLoading ? (
            <TableSkeleton rows={3} />
          ) : upcomingExams.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-center">
              <CheckCircle2 className="w-8 h-8 text-accent/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                No exams in the next 7 days
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Enjoy your break!
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {upcomingExams.map((exam) => {
                const daysLeft = Math.ceil(
                  (new Date(exam.examDate).getTime() - today.getTime()) /
                    (1000 * 60 * 60 * 24),
                );
                return (
                  <div
                    key={exam.id.toString()}
                    data-ocid={`upcoming-exam-${exam.id}`}
                    className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/60"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-foreground truncate">
                        {exam.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {exam.subject}
                      </p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="text-xs font-semibold text-foreground">
                        {formatDateStr(exam.examDate)}
                      </p>
                      <p
                        className={cn(
                          "text-xs font-medium",
                          daysLeft <= 2
                            ? "text-destructive"
                            : "text-muted-foreground",
                        )}
                      >
                        {daysLeft === 0
                          ? "Today!"
                          : daysLeft === 1
                            ? "Tomorrow"
                            : `in ${daysLeft} days`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Notices */}
      {(noticesLoading || notices.length > 0) && (
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Bell className="w-4 h-4 text-yellow-600" />
              Recent Notices
              {unread > 0 && (
                <span className="text-xs bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded-full font-bold">
                  {unread} new
                </span>
              )}
            </h3>
            <Link
              to="/student/notices"
              data-ocid="view-all-notices"
              className="text-xs text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
          {noticesLoading ? (
            <TableSkeleton rows={3} />
          ) : (
            <div className="space-y-2">
              {notices.slice(0, 4).map((notice) => (
                <Link
                  key={notice.id.toString()}
                  to="/student/notices"
                  data-ocid={`notice-item-${notice.id}`}
                  className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Bell className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-foreground truncate">
                      {notice.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(notice.publishDate)}
                    </p>
                  </div>
                  {!notice.isActive && (
                    <StatusBadge variant="inactive" label="Expired" />
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </StudentLayout>
  );
}
