import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { GraduationCap, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useBackend } from "../lib/backend";
import { Role } from "../types";
import type { UserProfile } from "../types";

function useRedirectAfterLogin() {
  const { loginStatus } = useInternetIdentity();
  const { actor, isFetching } = useBackend();
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (loginStatus !== "success" || !actor || isFetching) return;

    setChecking(true);
    actor
      .getCallerUserProfile()
      .then((profile: UserProfile | null) => {
        if (!profile) {
          return actor
            .saveCallerUserProfile({
              name: "New User",
              role: Role.student,
              email: "",
            })
            .then(() => {
              window.location.href = "/student/dashboard";
            });
        }
        if (profile.role === Role.admin) {
          window.location.href = "/admin/dashboard";
        } else if (profile.role === Role.teacher) {
          window.location.href = "/teacher/dashboard";
        } else {
          window.location.href = "/student/dashboard";
        }
      })
      .catch(() => {
        window.location.href = "/student/dashboard";
      })
      .finally(() => setChecking(false));
  }, [loginStatus, actor, isFetching]);

  return { checking };
}

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const { checking } = useRedirectAfterLogin();
  const isLoading =
    loginStatus === "logging-in" || checking || loginStatus === "success";

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-white font-bold font-display">
              Sanskar International
            </p>
            <p className="text-white/60 text-xs">School Management System</p>
          </div>
        </div>

        <div className="max-w-sm">
          <h1 className="text-4xl font-bold text-white font-display leading-tight mb-4">
            Empowering Education Through Technology
          </h1>
          <p className="text-white/70 text-base leading-relaxed">
            A unified platform for administrators, teachers, and students to
            manage academics, attendance, fees, and more — all in one place.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Students", value: "10,000+" },
            { label: "Teachers", value: "500+" },
            { label: "Classes", value: "200+" },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/10 rounded-xl p-4">
              <p className="text-white font-bold text-2xl font-display">
                {value}
              </p>
              <p className="text-white/60 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex lg:hidden items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-foreground font-bold font-display">
                Sanskar International
              </p>
              <p className="text-muted-foreground text-xs">
                School Management System
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground font-display">
                Welcome back
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Sign in with Internet Identity to continue
              </p>
            </div>

            <button
              type="button"
              data-ocid="login-btn"
              onClick={() => login()}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground rounded-xl py-3 px-4 font-semibold text-sm hover:bg-primary/90 transition-smooth disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {checking ? "Redirecting..." : "Signing in..."}
                </>
              ) : (
                <>
                  <GraduationCap className="w-4 h-4" />
                  Sign in with Internet Identity
                </>
              )}
            </button>

            <p className="text-xs text-muted-foreground text-center mt-6 leading-relaxed">
              Access is role-based. Admins, teachers, and students each see
              their own portal after sign in.
            </p>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground text-center font-medium mb-3">
                Role-based access
              </p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                {[
                  { role: "Admin", desc: "Full management" },
                  { role: "Teacher", desc: "Attendance & marks" },
                  { role: "Student", desc: "View personal data" },
                ].map(({ role, desc }) => (
                  <div key={role} className="bg-muted/40 rounded-lg p-2.5">
                    <p className="font-semibold text-foreground">{role}</p>
                    <p className="text-muted-foreground">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
