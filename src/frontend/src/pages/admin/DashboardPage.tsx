import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarCheck,
  DollarSign,
  GraduationCap,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { Skeleton } from "../../components/ui/skeleton";
import { useDashboardStats } from "../../hooks/useClasses";
import { useUserProfile } from "../../hooks/useUserProfile";
import { AdminLayout } from "../../layouts/AdminLayout";
import { formatCurrency, formatPercent } from "../../lib/utils";
import type { AttendanceByClass, MonthlyFeeTrend } from "../../types";

// ---------- Skeleton helpers ----------
function StatCardSkeleton() {
  return (
    <div className="bg-card rounded-xl border border-border p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-8 w-8 rounded-lg" />
      </div>
      <Skeleton className="h-8 w-24" />
      <Skeleton className="h-3 w-36" />
    </div>
  );
}

function ChartSkeleton({ height = 220 }: { height?: number }) {
  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <Skeleton className="h-5 w-40 mb-4" />
      <Skeleton style={{ height }} className="w-full rounded-lg" />
    </div>
  );
}

// ---------- Recharts custom tooltip ----------
interface TooltipProps {
  active?: boolean;
  payload?: { value: number; name?: string }[];
  label?: string;
  formatter?: (v: number) => string;
}

function ChartTooltip({ active, payload, label, formatter }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover border border-border rounded-lg shadow-md px-3 py-2 text-sm">
      <p className="font-medium text-foreground mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name ?? "v"} className="text-muted-foreground">
          {formatter ? formatter(p.value) : p.value}
        </p>
      ))}
    </div>
  );
}

// ---------- Quick action cards ----------
const quickActions = [
  {
    label: "Manage Students",
    description: "Add, edit, view student records",
    icon: GraduationCap,
    href: "/admin/students",
    ocid: "quick-students",
    color: "text-primary bg-primary/10",
  },
  {
    label: "Manage Teachers",
    description: "Faculty profiles & assignments",
    icon: Users,
    href: "/admin/teachers",
    ocid: "quick-teachers",
    color: "text-accent bg-accent/10",
  },
  {
    label: "Fee Collection",
    description: "Track payments & dues",
    icon: DollarSign,
    href: "/admin/fees",
    ocid: "quick-fees",
    color: "text-yellow-600 bg-yellow-100/60",
  },
  {
    label: "Attendance",
    description: "Daily records & reports",
    icon: CalendarCheck,
    href: "/admin/attendance",
    ocid: "quick-attendance",
    color: "text-secondary bg-secondary/20",
  },
  {
    label: "Classes & Sections",
    description: "Structure & timetable",
    icon: BookOpen,
    href: "/admin/classes",
    ocid: "quick-classes",
    color: "text-primary bg-primary/10",
  },
  {
    label: "Exams & Results",
    description: "Marks, grades & report cards",
    icon: TrendingUp,
    href: "/admin/exams",
    ocid: "quick-exams",
    color: "text-accent bg-accent/10",
  },
];

// ---------- Fee trend chart ----------
function FeeTrendChart({ data }: { data: MonthlyFeeTrend[] }) {
  const chartData = data.map((d) => ({
    month: d.month,
    amount: d.collected,
  }));

  if (!chartData.length) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-primary" />
          Monthly Fee Collection
        </h3>
        <div
          data-ocid="fee-chart-empty"
          className="flex flex-col items-center justify-center h-40 text-center"
        >
          <DollarSign className="w-8 h-8 text-muted-foreground/40 mb-2" />
          <p className="text-sm text-muted-foreground">
            No fee data available yet
          </p>
          <Link
            to="/admin/fees"
            className="text-xs text-primary hover:underline mt-1"
          >
            Go to Fees →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
        <DollarSign className="w-4 h-4 text-primary" />
        Monthly Fee Collection
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        Last 12 months revenue trend
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart
          data={chartData}
          margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) =>
              v >= 100000
                ? `₹${(v / 100000).toFixed(1)}L`
                : v >= 1000
                  ? `₹${(v / 1000).toFixed(0)}K`
                  : `₹${v}`
            }
            width={56}
          />
          <Tooltip
            content={<ChartTooltip formatter={(v) => formatCurrency(v)} />}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="hsl(var(--primary))"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "hsl(var(--primary))", strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "hsl(var(--primary))" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ---------- Attendance by class chart ----------
function AttendanceChart({ data }: { data: AttendanceByClass[] }) {
  const chartData = data.map((d) => ({
    name: d.className,
    pct: Math.round(d.percentage),
  }));

  if (!chartData.length) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <CalendarCheck className="w-4 h-4 text-accent" />
          Attendance by Class
        </h3>
        <div
          data-ocid="attendance-chart-empty"
          className="flex flex-col items-center justify-center h-40 text-center"
        >
          <CalendarCheck className="w-8 h-8 text-muted-foreground/40 mb-2" />
          <p className="text-sm text-muted-foreground">
            No attendance data yet
          </p>
          <Link
            to="/admin/attendance"
            className="text-xs text-primary hover:underline mt-1"
          >
            Mark attendance →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
        <CalendarCheck className="w-4 h-4 text-accent" />
        Attendance by Class
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        Today's class-wise attendance percentage
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={chartData}
          margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
          barSize={24}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
            tickFormatter={(v: number) => `${v}%`}
            width={40}
          />
          <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
          <Bar dataKey="pct" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ---------- Main page ----------
export default function DashboardPage() {
  const { data: stats, isLoading } = useDashboardStats();
  const { data: profile } = useUserProfile();

  return (
    <AdminLayout pageTitle="Dashboard">
      <PageHeader
        title={`Welcome back, ${profile?.name ?? "Admin"}!`}
        subtitle={new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
        breadcrumb={["Admin", "Dashboard"]}
      />

      <div className="space-y-6">
        {/* Stat Cards */}
        <div className="data-grid">
          {isLoading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>
              <StatCard
                title="Total Students"
                value={
                  stats
                    ? Number(stats.totalStudents).toLocaleString("en-IN")
                    : "0"
                }
                icon={<GraduationCap className="w-5 h-5" />}
                variant="primary"
                subtitle="Enrolled this academic year"
              />
              <StatCard
                title="Total Teachers"
                value={
                  stats
                    ? Number(stats.totalTeachers).toLocaleString("en-IN")
                    : "0"
                }
                icon={<Users className="w-5 h-5" />}
                variant="default"
                subtitle="Active faculty members"
              />
              <StatCard
                title="Attendance Rate"
                value={stats ? formatPercent(stats.attendancePercentage) : "0%"}
                icon={<TrendingUp className="w-5 h-5" />}
                variant="success"
                subtitle="Overall present today"
              />
              <StatCard
                title="Fees Collected"
                value={stats ? formatCurrency(stats.totalFeesCollected) : "₹0"}
                icon={<DollarSign className="w-5 h-5" />}
                variant="warning"
                subtitle="Current academic year"
              />
            </>
          )}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {isLoading ? (
            <>
              <ChartSkeleton height={220} />
              <ChartSkeleton height={220} />
            </>
          ) : (
            <>
              <FeeTrendChart data={stats?.monthlyFeeTrend ?? []} />
              <AttendanceChart data={stats?.attendanceByClass ?? []} />
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map(
              ({ label, description, icon: Icon, href, ocid, color }) => (
                <Link
                  key={href}
                  to={href}
                  data-ocid={ocid}
                  className="bg-card border border-border rounded-xl p-4 flex flex-col items-center gap-2 text-center hover:border-primary/40 hover:shadow-md transition-smooth group"
                >
                  <span
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${color} group-hover:scale-110 transition-smooth`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-semibold text-foreground leading-tight">
                    {label}
                  </span>
                  <span className="text-[10px] text-muted-foreground leading-tight hidden sm:block">
                    {description}
                  </span>
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
