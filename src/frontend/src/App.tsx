import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";
import { Toaster } from "sonner";
import { PageLoader } from "./components/ui/LoadingSpinner";
import { useBackend } from "./lib/backend";
import { Role } from "./types";
import type { UserProfile } from "./types";

// Root
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
  notFoundComponent: () => {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
    return null;
  },
});

// Lazy page imports
const LoginPage = lazy(() => import("./pages/LoginPage"));
const AdminDashboardPage = lazy(() => import("./pages/admin/DashboardPage"));
const AdminStudentsPage = lazy(() => import("./pages/admin/StudentsPage"));
const AdminStudentDetailPage = lazy(
  () => import("./pages/admin/StudentDetailPage"),
);
const AdminTeachersPage = lazy(() => import("./pages/admin/TeachersPage"));
const AdminTeacherDetailPage = lazy(
  () => import("./pages/admin/TeacherDetailPage"),
);
const AdminClassesPage = lazy(() => import("./pages/admin/ClassesPage"));
const AdminAttendancePage = lazy(() => import("./pages/admin/AttendancePage"));
const AdminExamsPage = lazy(() => import("./pages/admin/ExamsPage"));
const AdminFeesPage = lazy(() => import("./pages/admin/FeesPage"));
const AdminNoticesPage = lazy(() => import("./pages/admin/NoticesPage"));
const TeacherDashboardPage = lazy(
  () => import("./pages/teacher/DashboardPage"),
);
const TeacherAttendancePage = lazy(
  () => import("./pages/teacher/AttendancePage"),
);
const TeacherMarksPage = lazy(() => import("./pages/teacher/MarksPage"));
const TeacherNoticesPage = lazy(() => import("./pages/teacher/NoticesPage"));
const StudentDashboardPage = lazy(
  () => import("./pages/student/DashboardPage"),
);
const StudentAttendancePage = lazy(
  () => import("./pages/student/AttendancePage"),
);
const StudentResultsPage = lazy(() => import("./pages/student/ResultsPage"));
const StudentFeesPage = lazy(() => import("./pages/student/FeesPage"));
const StudentNoticesPage = lazy(() => import("./pages/student/NoticesPage"));

function SuspenseWrap({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

/** Redirect to the correct portal if the user's role doesn't match or is not logged in. */
function useRoleGuard(requiredRole: Role) {
  const { actor, isFetching } = useBackend();
  const { loginStatus } = useInternetIdentity();

  useEffect(() => {
    // Not logged in — send to login
    if (loginStatus === "initializing" || loginStatus === "loginError") {
      window.location.href = "/";
      return;
    }
    if (!actor || isFetching || loginStatus !== "success") return;

    actor
      .getCallerUserProfile()
      .then((profile: UserProfile | null) => {
        if (!profile) {
          window.location.href = "/";
          return;
        }
        if (profile.role !== requiredRole) {
          if (profile.role === Role.admin) {
            window.location.href = "/admin/dashboard";
          } else if (profile.role === Role.teacher) {
            window.location.href = "/teacher/dashboard";
          } else {
            window.location.href = "/student/dashboard";
          }
        }
      })
      .catch(() => {
        window.location.href = "/";
      });
  }, [actor, isFetching, loginStatus, requiredRole]);
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  useRoleGuard(Role.admin);
  return <>{children}</>;
}

function TeacherGuard({ children }: { children: React.ReactNode }) {
  useRoleGuard(Role.teacher);
  return <>{children}</>;
}

function StudentGuard({ children }: { children: React.ReactNode }) {
  useRoleGuard(Role.student);
  return <>{children}</>;
}

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <SuspenseWrap>
      <LoginPage />
    </SuspenseWrap>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <AdminGuard>
      <Outlet />
    </AdminGuard>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/dashboard",
  component: () => (
    <SuspenseWrap>
      <AdminDashboardPage />
    </SuspenseWrap>
  ),
});

const adminStudentsRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/students",
  component: () => (
    <SuspenseWrap>
      <AdminStudentsPage />
    </SuspenseWrap>
  ),
});

const adminStudentDetailRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/students/$id",
  component: () => (
    <SuspenseWrap>
      <AdminStudentDetailPage />
    </SuspenseWrap>
  ),
});

const adminTeachersRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/teachers",
  component: () => (
    <SuspenseWrap>
      <AdminTeachersPage />
    </SuspenseWrap>
  ),
});

const adminTeacherDetailRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/teachers/$id",
  component: () => (
    <SuspenseWrap>
      <AdminTeacherDetailPage />
    </SuspenseWrap>
  ),
});

const adminClassesRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/classes",
  component: () => (
    <SuspenseWrap>
      <AdminClassesPage />
    </SuspenseWrap>
  ),
});

const adminAttendanceRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/attendance",
  component: () => (
    <SuspenseWrap>
      <AdminAttendancePage />
    </SuspenseWrap>
  ),
});

const adminExamsRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/exams",
  component: () => (
    <SuspenseWrap>
      <AdminExamsPage />
    </SuspenseWrap>
  ),
});

const adminFeesRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/fees",
  component: () => (
    <SuspenseWrap>
      <AdminFeesPage />
    </SuspenseWrap>
  ),
});

const adminNoticesRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/notices",
  component: () => (
    <SuspenseWrap>
      <AdminNoticesPage />
    </SuspenseWrap>
  ),
});

const teacherRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/teacher",
  component: () => (
    <TeacherGuard>
      <Outlet />
    </TeacherGuard>
  ),
});

const teacherDashboardRoute = createRoute({
  getParentRoute: () => teacherRoute,
  path: "/dashboard",
  component: () => (
    <SuspenseWrap>
      <TeacherDashboardPage />
    </SuspenseWrap>
  ),
});

const teacherAttendanceRoute = createRoute({
  getParentRoute: () => teacherRoute,
  path: "/attendance",
  component: () => (
    <SuspenseWrap>
      <TeacherAttendancePage />
    </SuspenseWrap>
  ),
});

const teacherMarksRoute = createRoute({
  getParentRoute: () => teacherRoute,
  path: "/marks",
  component: () => (
    <SuspenseWrap>
      <TeacherMarksPage />
    </SuspenseWrap>
  ),
});

const teacherNoticesRoute = createRoute({
  getParentRoute: () => teacherRoute,
  path: "/notices",
  component: () => (
    <SuspenseWrap>
      <TeacherNoticesPage />
    </SuspenseWrap>
  ),
});

const studentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/student",
  component: () => (
    <StudentGuard>
      <Outlet />
    </StudentGuard>
  ),
});

const studentDashboardRoute = createRoute({
  getParentRoute: () => studentRoute,
  path: "/dashboard",
  component: () => (
    <SuspenseWrap>
      <StudentDashboardPage />
    </SuspenseWrap>
  ),
});

const studentAttendanceRoute = createRoute({
  getParentRoute: () => studentRoute,
  path: "/attendance",
  component: () => (
    <SuspenseWrap>
      <StudentAttendancePage />
    </SuspenseWrap>
  ),
});

const studentResultsRoute = createRoute({
  getParentRoute: () => studentRoute,
  path: "/results",
  component: () => (
    <SuspenseWrap>
      <StudentResultsPage />
    </SuspenseWrap>
  ),
});

const studentFeesRoute = createRoute({
  getParentRoute: () => studentRoute,
  path: "/fees",
  component: () => (
    <SuspenseWrap>
      <StudentFeesPage />
    </SuspenseWrap>
  ),
});

const studentNoticesRoute = createRoute({
  getParentRoute: () => studentRoute,
  path: "/notices",
  component: () => (
    <SuspenseWrap>
      <StudentNoticesPage />
    </SuspenseWrap>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  adminRoute.addChildren([
    adminDashboardRoute,
    adminStudentsRoute,
    adminStudentDetailRoute,
    adminTeachersRoute,
    adminTeacherDetailRoute,
    adminClassesRoute,
    adminAttendanceRoute,
    adminExamsRoute,
    adminFeesRoute,
    adminNoticesRoute,
  ]),
  teacherRoute.addChildren([
    teacherDashboardRoute,
    teacherAttendanceRoute,
    teacherMarksRoute,
    teacherNoticesRoute,
  ]),
  studentRoute.addChildren([
    studentDashboardRoute,
    studentAttendanceRoute,
    studentResultsRoute,
    studentFeesRoute,
    studentNoticesRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
