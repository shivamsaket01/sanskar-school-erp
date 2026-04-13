import { PenLine } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/ui/skeleton";
import { useClasses, useSections } from "../../hooks/useClasses";
import { useEnterMarks, useExamResults, useExams } from "../../hooks/useExams";
import { useStudents } from "../../hooks/useStudents";
import { useListUsers } from "../../hooks/useUserProfile";
import { TeacherLayout } from "../../layouts/TeacherLayout";
import { cn } from "../../lib/utils";
import type { ClassId, ExamId, SectionId } from "../../types";

interface MarksRow {
  studentId: bigint;
  rollNumber: string;
  name: string;
  marks: string;
  existingMarks?: number;
  existingGrade?: string;
  existingPercentage?: number;
}

function getGrade(percentage: number): string {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

function gradeVariant(
  grade: string,
): "success" | "info" | "warning" | "danger" | "default" {
  if (grade === "A+" || grade === "A") return "success";
  if (grade === "B+" || grade === "B") return "info";
  if (grade === "C" || grade === "D") return "warning";
  if (grade === "F") return "danger";
  return "default";
}

export default function TeacherMarksPage() {
  const [classId, setClassId] = useState<ClassId | null>(null);
  const [sectionId, setSectionId] = useState<SectionId | null>(null);
  const [examId, setExamId] = useState<ExamId | null>(null);
  const [rows, setRows] = useState<MarksRow[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: classes = [], isLoading: classesLoading } = useClasses();
  const { data: sections = [] } = useSections(classId ?? undefined);
  const { data: exams = [], isLoading: examsLoading } = useExams(
    classId ?? undefined,
  );
  const { data: studentsResp, isLoading: studentsLoading } = useStudents(
    classId && sectionId ? { classId, sectionId } : classId ? { classId } : {},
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

  const { data: existingResults = [], isLoading: resultsLoading } =
    useExamResults(examId);

  const enterMarks = useEnterMarks();

  const selectedExam = useMemo(
    () => exams.find((e) => e.id === examId) ?? null,
    [exams, examId],
  );

  useEffect(() => {
    if (!examId || students.length === 0) {
      setRows([]);
      return;
    }
    const resultsMap = new Map(
      existingResults.map((r) => [r.studentId.toString(), r]),
    );
    setRows(
      students.map((s) => {
        const existing = resultsMap.get(s.id.toString());
        return {
          studentId: s.id,
          rollNumber: s.rollNumber,
          name: userMap.get(s.userId.toString())?.name ?? s.rollNumber,
          marks: existing ? String(existing.marksObtained) : "",
          existingMarks: existing?.marksObtained,
          existingGrade: existing?.grade,
          existingPercentage: existing?.percentage,
        };
      }),
    );
  }, [students, existingResults, examId, userMap]);

  function handleMarksChange(studentId: bigint, value: string) {
    setRows((prev) =>
      prev.map((r) => (r.studentId === studentId ? { ...r, marks: value } : r)),
    );
  }

  const totalMarks = selectedExam ? Number(selectedExam.totalMarks) : 100;

  async function handleSubmit() {
    if (!examId) return;
    const invalid = rows.filter(
      (r) =>
        r.marks !== "" && (Number(r.marks) < 0 || Number(r.marks) > totalMarks),
    );
    if (invalid.length > 0) {
      toast.error(`Invalid marks: must be between 0 and ${totalMarks}`);
      return;
    }
    const toSubmit = rows.filter((r) => r.marks !== "");
    if (toSubmit.length === 0) {
      toast.error("No marks entered");
      return;
    }
    setIsSubmitting(true);
    let failed = 0;
    for (const row of toSubmit) {
      try {
        await enterMarks.mutateAsync({
          studentId: row.studentId,
          examId,
          marksObtained: Number(row.marks),
          remarks: "",
        });
      } catch {
        failed++;
      }
    }
    setIsSubmitting(false);
    if (failed === 0) {
      toast.success(`Marks submitted for ${toSubmit.length} students!`);
    } else {
      toast.error(`${failed} entries failed`, {
        description: "Some marks may already be entered",
      });
    }
  }

  const isLoading = studentsLoading || resultsLoading;
  const isReady = !!examId && rows.length > 0;

  return (
    <TeacherLayout pageTitle="Enter Marks">
      <PageHeader
        title="Enter Exam Marks"
        subtitle="Record student exam results and grades"
        breadcrumb={["Teacher", "Marks"]}
      />

      {/* Filters */}
      <div className="bg-card border border-border rounded-xl p-5 mb-5">
        <h3 className="font-semibold text-foreground mb-4 text-sm">
          Select Exam &amp; Class
        </h3>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="marks-class"
              className="text-xs text-muted-foreground font-medium"
            >
              Class
            </label>
            <select
              id="marks-class"
              value={classId?.toString() ?? ""}
              onChange={(e) => {
                setClassId(e.target.value ? BigInt(e.target.value) : null);
                setSectionId(null);
                setExamId(null);
                setRows([]);
              }}
              data-ocid="marks-class-select"
              disabled={classesLoading}
              className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]"
            >
              <option value="">All Classes</option>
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
                htmlFor="marks-section"
                className="text-xs text-muted-foreground font-medium"
              >
                Section
              </label>
              <select
                id="marks-section"
                value={sectionId?.toString() ?? ""}
                onChange={(e) =>
                  setSectionId(e.target.value ? BigInt(e.target.value) : null)
                }
                data-ocid="marks-section-select"
                className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]"
              >
                <option value="">All Sections</option>
                {sections.map((s) => (
                  <option key={s.id.toString()} value={s.id.toString()}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label
              htmlFor="marks-exam"
              className="text-xs text-muted-foreground font-medium"
            >
              Exam
            </label>
            <select
              id="marks-exam"
              value={examId?.toString() ?? ""}
              onChange={(e) =>
                setExamId(e.target.value ? BigInt(e.target.value) : null)
              }
              data-ocid="marks-exam-select"
              disabled={examsLoading}
              className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-[180px]"
            >
              <option value="">Select Exam</option>
              {exams.map((e) => (
                <option key={e.id.toString()} value={e.id.toString()}>
                  {e.name} — {e.subject} ({e.examDate})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Exam info pill */}
        {selectedExam && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              Subject: {selectedExam.subject}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-muted text-foreground border border-border">
              Date: {selectedExam.examDate}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-accent/10 text-accent border border-accent/20">
              Total Marks: {totalMarks}
            </span>
          </div>
        )}
      </div>

      {/* Marks Table */}
      {!examId ? (
        <div className="bg-card border border-border rounded-xl">
          <EmptyState
            icon={<PenLine className="w-8 h-8" />}
            title="Select an exam"
            description="Choose a class and exam above to load the student list"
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
            icon={<PenLine className="w-8 h-8" />}
            title="No students found"
            description="No students enrolled in the selected class/section"
          />
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide w-10">
                    #
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Student Name
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Roll No.
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Marks (/{totalMarks})
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    %
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row, idx) => {
                  const marksNum = row.marks !== "" ? Number(row.marks) : null;
                  const isInvalid =
                    marksNum !== null &&
                    (marksNum < 0 || marksNum > totalMarks);
                  const pct =
                    marksNum !== null && !isInvalid
                      ? (marksNum / totalMarks) * 100
                      : null;
                  const grade = pct !== null ? getGrade(pct) : null;

                  return (
                    <tr
                      key={row.studentId.toString()}
                      className={cn(
                        "transition-colors",
                        isInvalid ? "bg-destructive/5" : "hover:bg-muted/20",
                      )}
                      data-ocid="marks-row"
                    >
                      <td className="px-5 py-3 text-muted-foreground text-xs">
                        {idx + 1}
                      </td>
                      <td className="px-5 py-3 font-medium text-foreground">
                        {row.name}
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-xs font-mono">
                        {row.rollNumber}
                      </td>
                      <td className="px-5 py-3">
                        <input
                          type="number"
                          min={0}
                          max={totalMarks}
                          value={row.marks}
                          placeholder={
                            row.existingMarks !== undefined
                              ? String(row.existingMarks)
                              : "—"
                          }
                          onChange={(e) =>
                            handleMarksChange(row.studentId, e.target.value)
                          }
                          data-ocid="marks-input"
                          className={cn(
                            "w-20 border rounded-lg px-2 py-1.5 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring",
                            isInvalid
                              ? "border-destructive focus:ring-destructive"
                              : "border-input",
                          )}
                        />
                        {row.existingMarks !== undefined && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            (was {row.existingMarks})
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-sm text-muted-foreground">
                        {pct !== null
                          ? `${pct.toFixed(1)}%`
                          : row.existingPercentage !== undefined
                            ? `${row.existingPercentage.toFixed(1)}%`
                            : "—"}
                      </td>
                      <td className="px-5 py-3">
                        {grade ? (
                          <StatusBadge
                            variant={gradeVariant(grade)}
                            label={grade}
                          />
                        ) : row.existingGrade ? (
                          <StatusBadge
                            variant={gradeVariant(row.existingGrade)}
                            label={row.existingGrade}
                          />
                        ) : (
                          <span className="text-muted-foreground text-xs">
                            —
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-5 py-4 border-t border-border bg-muted/20">
            <p className="text-sm text-muted-foreground">
              {rows.filter((r) => r.marks !== "").length} of {rows.length}{" "}
              entries filled
            </p>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !isReady}
              data-ocid="submit-marks-btn"
              className="bg-primary text-primary-foreground"
            >
              {isSubmitting ? "Submitting..." : "Submit Marks"}
            </Button>
          </div>
        </div>
      )}
    </TeacherLayout>
  );
}
