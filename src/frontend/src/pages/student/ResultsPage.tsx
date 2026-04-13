import { Search, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Skeleton } from "../../components/ui/skeleton";
import { useMyResults } from "../../hooks/useExams";
import { StudentLayout } from "../../layouts/StudentLayout";
import { formatDate, formatDateStr } from "../../lib/utils";
import { cn } from "../../lib/utils";
import type { ExamResult } from "../../types";

function gradeColor(grade: string) {
  const g = grade?.toUpperCase() ?? "";
  if (g === "A+" || g === "A") return "text-accent font-bold";
  if (g === "B+" || g === "B") return "text-primary font-bold";
  if (g === "C+" || g === "C") return "text-yellow-600 font-bold";
  return "text-destructive font-bold";
}

function ResultRowCard({ result }: { result: ExamResult }) {
  const passed = result.percentage >= 35;
  return (
    <div
      data-ocid={`result-card-${result.id}`}
      className={cn(
        "rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center gap-3 transition-colors",
        passed
          ? "bg-accent/5 border-accent/20 hover:bg-accent/10"
          : "bg-destructive/5 border-destructive/20 hover:bg-destructive/10",
      )}
    >
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-foreground text-sm truncate">
          Exam #{result.examId.toString()}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {formatDate(result.createdAt)}
        </p>
      </div>
      <div className="flex items-center gap-4 flex-wrap">
        <div className="text-center min-w-[60px]">
          <p className="text-xs text-muted-foreground">Marks</p>
          <p className="text-sm font-semibold text-foreground font-mono">
            {result.marksObtained}
          </p>
        </div>
        <div className="text-center min-w-[60px]">
          <p className="text-xs text-muted-foreground">Percentage</p>
          <p className="text-sm font-semibold text-foreground font-mono">
            {result.percentage.toFixed(1)}%
          </p>
        </div>
        <div className="text-center min-w-[40px]">
          <p className="text-xs text-muted-foreground">Grade</p>
          <p className={cn("text-sm", gradeColor(result.grade))}>
            {result.grade}
          </p>
        </div>
        <StatusBadge
          variant={passed ? "success" : "danger"}
          label={passed ? "Pass" : "Fail"}
        />
      </div>
    </div>
  );
}

type SortKey = "date" | "percentage" | "grade";

export default function StudentResultsPage() {
  const { data: allResults = [], isLoading } = useMyResults();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("date");
  const [sortAsc, setSortAsc] = useState(false);

  const filtered = useMemo(() => {
    let items = [...allResults];
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (r) =>
          r.examId.toString().includes(q) ||
          r.grade.toLowerCase().includes(q) ||
          r.remarks.toLowerCase().includes(q),
      );
    }
    items.sort((a, b) => {
      let diff = 0;
      if (sortBy === "date") diff = Number(a.createdAt) - Number(b.createdAt);
      else if (sortBy === "percentage") diff = a.percentage - b.percentage;
      else if (sortBy === "grade") diff = a.grade.localeCompare(b.grade);
      return sortAsc ? diff : -diff;
    });
    return items;
  }, [allResults, search, sortBy, sortAsc]);

  const totalExams = allResults.length;
  const passCount = allResults.filter((r) => r.percentage >= 35).length;
  const avgPct =
    allResults.length > 0
      ? allResults.reduce((sum, r) => sum + r.percentage, 0) / allResults.length
      : 0;
  const topGrade = allResults.reduce(
    (best, r) => (r.percentage > best ? r.percentage : best),
    0,
  );

  function toggleSort(key: SortKey) {
    if (sortBy === key) setSortAsc((v) => !v);
    else {
      setSortBy(key);
      setSortAsc(false);
    }
  }

  const SortBtn = ({ label, k }: { label: string; k: SortKey }) => (
    <button
      type="button"
      onClick={() => toggleSort(k)}
      className={cn(
        "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
        sortBy === k
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
      )}
    >
      {label} {sortBy === k ? (sortAsc ? "↑" : "↓") : ""}
    </button>
  );

  return (
    <StudentLayout pageTitle="My Results">
      <PageHeader
        title="My Exam Results"
        subtitle="View your complete academic performance record"
        breadcrumb={["Student", "Results"]}
      />

      {/* Summary row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {isLoading ? (
          ["rs1", "rs2", "rs3", "rs4"].map((k) => (
            <Skeleton key={k} className="h-20 rounded-xl" />
          ))
        ) : (
          <>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-foreground font-display">
                {totalExams}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Total Exams</p>
            </div>
            <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-accent font-display">
                {passCount}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Passed</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-foreground font-display">
                {avgPct.toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Average Score
              </p>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-primary font-display">
                {topGrade.toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground mt-1">Best Score</p>
            </div>
          </>
        )}
      </div>

      {/* Filter & Sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            data-ocid="results-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by exam ID, grade, remarks..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div
          className="flex items-center gap-2 flex-wrap"
          data-ocid="results-sort"
        >
          <span className="text-xs text-muted-foreground shrink-0">
            Sort by:
          </span>
          <SortBtn label="Date" k="date" />
          <SortBtn label="Score" k="percentage" />
          <SortBtn label="Grade" k="grade" />
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="space-y-3">
          {["rl1", "rl2", "rl3"].map((k) => (
            <Skeleton key={k} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="results-empty"
          className="flex flex-col items-center justify-center h-48 bg-card border border-border rounded-xl text-center"
        >
          <Trophy className="w-10 h-10 text-muted-foreground/40 mb-3" />
          <p className="font-semibold text-foreground">
            {search ? "No results matching your search" : "No exam results yet"}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {search
              ? "Try a different search term"
              : "Your exam results will appear here once entered"}
          </p>
        </div>
      ) : (
        <>
          <div className="mb-3 text-xs text-muted-foreground">
            Showing {filtered.length} of {totalExams} result
            {totalExams !== 1 ? "s" : ""}
          </div>

          {/* Table view for larger screens */}
          <div className="hidden sm:block bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                      Exam
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                      Date
                    </th>
                    <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground">
                      Marks
                    </th>
                    <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground">
                      %
                    </th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-muted-foreground">
                      Grade
                    </th>
                    <th className="py-3 px-4 text-center text-xs font-semibold text-muted-foreground">
                      Status
                    </th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                      Remarks
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((result: ExamResult) => {
                    const passed = result.percentage >= 35;
                    return (
                      <tr
                        key={result.id.toString()}
                        data-ocid={`result-row-${result.id}`}
                        className={cn(
                          "border-b border-border last:border-0 transition-colors",
                          passed
                            ? "hover:bg-accent/5"
                            : "hover:bg-destructive/5",
                        )}
                      >
                        <td className="py-3 px-4 font-medium text-foreground">
                          Exam #{result.examId.toString()}
                        </td>
                        <td className="py-3 px-4 text-muted-foreground text-xs">
                          {formatDate(result.createdAt)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-sm">
                          {result.marksObtained}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-sm">
                          {result.percentage.toFixed(1)}%
                        </td>
                        <td
                          className={cn(
                            "py-3 px-4 text-center text-sm",
                            gradeColor(result.grade),
                          )}
                        >
                          {result.grade}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <StatusBadge
                            variant={passed ? "success" : "danger"}
                            label={passed ? "Pass" : "Fail"}
                          />
                        </td>
                        <td className="py-3 px-4 text-muted-foreground text-xs max-w-[200px] truncate">
                          {result.remarks || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card view for mobile */}
          <div className="sm:hidden space-y-3">
            {filtered.map((result: ExamResult) => (
              <ResultRowCard key={result.id.toString()} result={result} />
            ))}
          </div>
        </>
      )}
    </StudentLayout>
  );
}
