import { r as reactExports, j as jsxRuntimeExports, k as formatDate, e as cn } from "./index-BpChTRr_.js";
import { P as PageHeader } from "./useNotices-BpxGyKHj.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { e as useMyResults } from "./useExams-Ca8FVlAJ.js";
import { S as StudentLayout, T as Trophy } from "./StudentLayout-BYpUkVb4.js";
import { S as Search } from "./search-BUntNAC5.js";
import "./graduation-cap-A3BzamBV.js";
import "./dollar-sign-Bt2s_zzZ.js";
function gradeColor(grade) {
  const g = (grade == null ? void 0 : grade.toUpperCase()) ?? "";
  if (g === "A+" || g === "A") return "text-accent font-bold";
  if (g === "B+" || g === "B") return "text-primary font-bold";
  if (g === "C+" || g === "C") return "text-yellow-600 font-bold";
  return "text-destructive font-bold";
}
function ResultRowCard({ result }) {
  const passed = result.percentage >= 35;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `result-card-${result.id}`,
      className: cn(
        "rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center gap-3 transition-colors",
        passed ? "bg-accent/5 border-accent/20 hover:bg-accent/10" : "bg-destructive/5 border-destructive/20 hover:bg-destructive/10"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm truncate", children: [
            "Exam #",
            result.examId.toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(result.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center min-w-[60px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Marks" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-mono", children: result.marksObtained })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center min-w-[60px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Percentage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground font-mono", children: [
              result.percentage.toFixed(1),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center min-w-[40px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Grade" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("text-sm", gradeColor(result.grade)), children: result.grade })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatusBadge,
            {
              variant: passed ? "success" : "danger",
              label: passed ? "Pass" : "Fail"
            }
          )
        ] })
      ]
    }
  );
}
function StudentResultsPage() {
  const { data: allResults = [], isLoading } = useMyResults();
  const [search, setSearch] = reactExports.useState("");
  const [sortBy, setSortBy] = reactExports.useState("date");
  const [sortAsc, setSortAsc] = reactExports.useState(false);
  const filtered = reactExports.useMemo(() => {
    let items = [...allResults];
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (r) => r.examId.toString().includes(q) || r.grade.toLowerCase().includes(q) || r.remarks.toLowerCase().includes(q)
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
  const avgPct = allResults.length > 0 ? allResults.reduce((sum, r) => sum + r.percentage, 0) / allResults.length : 0;
  const topGrade = allResults.reduce(
    (best, r) => r.percentage > best ? r.percentage : best,
    0
  );
  function toggleSort(key) {
    if (sortBy === key) setSortAsc((v) => !v);
    else {
      setSortBy(key);
      setSortAsc(false);
    }
  }
  const SortBtn = ({ label, k }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => toggleSort(k),
      className: cn(
        "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
        sortBy === k ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
      ),
      children: [
        label,
        " ",
        sortBy === k ? sortAsc ? "↑" : "↓" : ""
      ]
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { pageTitle: "My Results", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "My Exam Results",
        subtitle: "View your complete academic performance record",
        breadcrumb: ["Student", "Results"]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: isLoading ? ["rs1", "rs2", "rs3", "rs4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, k)) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground font-display", children: totalExams }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Total Exams" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/5 border border-accent/20 rounded-xl p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-accent font-display", children: passCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Passed" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-foreground font-display", children: [
          avgPct.toFixed(1),
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Average Score" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-xl p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-primary font-display", children: [
          topGrade.toFixed(1),
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Best Score" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "results-search",
            type: "text",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Search by exam ID, grade, remarks...",
            className: "w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 flex-wrap",
          "data-ocid": "results-sort",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: "Sort by:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SortBtn, { label: "Date", k: "date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SortBtn, { label: "Score", k: "percentage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SortBtn, { label: "Grade", k: "grade" })
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["rl1", "rl2", "rl3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "results-empty",
        className: "flex flex-col items-center justify-center h-48 bg-card border border-border rounded-xl text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-10 h-10 text-muted-foreground/40 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: search ? "No results matching your search" : "No exam results yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: search ? "Try a different search term" : "Your exam results will appear here once entered" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 text-xs text-muted-foreground", children: [
        "Showing ",
        filtered.length,
        " of ",
        totalExams,
        " result",
        totalExams !== 1 ? "s" : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block bg-card border border-border rounded-xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Exam" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground", children: "Marks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground", children: "%" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-center text-xs font-semibold text-muted-foreground", children: "Grade" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-center text-xs font-semibold text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Remarks" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((result) => {
          const passed = result.percentage >= 35;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `result-row-${result.id}`,
              className: cn(
                "border-b border-border last:border-0 transition-colors",
                passed ? "hover:bg-accent/5" : "hover:bg-destructive/5"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4 font-medium text-foreground", children: [
                  "Exam #",
                  result.examId.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-xs", children: formatDate(result.createdAt) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right font-mono text-sm", children: result.marksObtained }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4 text-right font-mono text-sm", children: [
                  result.percentage.toFixed(1),
                  "%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: cn(
                      "py-3 px-4 text-center text-sm",
                      gradeColor(result.grade)
                    ),
                    children: result.grade
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    variant: passed ? "success" : "danger",
                    label: passed ? "Pass" : "Fail"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-xs max-w-[200px] truncate", children: result.remarks || "—" })
              ]
            },
            result.id.toString()
          );
        }) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:hidden space-y-3", children: filtered.map((result) => /* @__PURE__ */ jsxRuntimeExports.jsx(ResultRowCard, { result }, result.id.toString())) })
    ] })
  ] });
}
export {
  StudentResultsPage as default
};
