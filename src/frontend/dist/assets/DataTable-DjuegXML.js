import { r as reactExports, j as jsxRuntimeExports, e as cn, g as LoadingSpinner } from "./index-BpChTRr_.js";
import { S as Search } from "./search-BUntNAC5.js";
import { C as ChevronLeft } from "./chevron-left-BqlghVAa.js";
import { C as ChevronRight } from "./chevron-right-BAD9r6Ha.js";
function DataTable({
  columns,
  data,
  loading = false,
  searchable = false,
  searchPlaceholder = "Search...",
  onSearch,
  totalCount,
  page = 1,
  pageSize = 20,
  onPageChange,
  emptyMessage = "No records found.",
  rowKey,
  onRowClick,
  className
}) {
  const [searchVal, setSearchVal] = reactExports.useState("");
  const totalPages = totalCount ? Math.ceil(totalCount / pageSize) : 1;
  function handleSearch(e) {
    setSearchVal(e.target.value);
    onSearch == null ? void 0 : onSearch(e.target.value);
  }
  function handleRowClick(row) {
    onRowClick == null ? void 0 : onRowClick(row);
  }
  function handleRowKeyDown(e, row) {
    if (e.key === "Enter" || e.key === " ") handleRowClick(row);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex flex-col gap-3", className), children: [
    searchable && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          "data-ocid": "table-search",
          type: "text",
          value: searchVal,
          onChange: handleSearch,
          placeholder: searchPlaceholder,
          className: "w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border overflow-hidden bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: columns.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: cn(
            "px-4 py-3 font-semibold text-muted-foreground text-left",
            col.align === "center" && "text-center",
            col.align === "right" && "text-right",
            col.className
          ),
          children: col.header
        },
        col.key
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, className: "py-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { className: "mx-auto" }) }) }) : data.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "td",
        {
          colSpan: columns.length,
          className: "py-12 text-center text-muted-foreground",
          children: emptyMessage
        }
      ) }) : data.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "tr",
        {
          "data-ocid": "table-row",
          onClick: () => handleRowClick(row),
          onKeyDown: (e) => handleRowKeyDown(e, row),
          tabIndex: onRowClick ? 0 : void 0,
          className: cn(
            "border-b border-border last:border-0 transition-colors hover:bg-muted/20",
            onRowClick && "cursor-pointer"
          ),
          children: columns.map((col) => {
            const rawValue = row[col.key];
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                className: cn(
                  "px-4 py-3",
                  col.align === "center" && "text-center",
                  col.align === "right" && "text-right",
                  col.className
                ),
                children: col.render ? col.render(rawValue, row) : String(rawValue ?? "")
              },
              col.key
            );
          })
        },
        rowKey(row)
      )) })
    ] }) }) }),
    onPageChange && totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Page ",
        page,
        " of ",
        totalPages,
        " ",
        totalCount !== void 0 && `(${totalCount} total)`
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", "data-ocid": "table-pagination", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onPageChange(page - 1),
            disabled: page <= 1,
            className: "p-1.5 rounded hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed",
            "aria-label": "Previous page",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onPageChange(page + 1),
            disabled: page >= totalPages,
            className: "p-1.5 rounded hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed",
            "aria-label": "Next page",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          }
        )
      ] })
    ] })
  ] });
}
export {
  DataTable as D
};
