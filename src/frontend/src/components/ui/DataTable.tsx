import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import { cn } from "../../lib/utils";
import { LoadingSpinner } from "./LoadingSpinner";

export interface Column<T> {
  key: string;
  header: string;
  render?: (value: unknown, row: T) => ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  totalCount?: number;
  page?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  emptyMessage?: string;
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function DataTable<T>({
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
  className,
}: DataTableProps<T>) {
  const [searchVal, setSearchVal] = useState("");
  const totalPages = totalCount ? Math.ceil(totalCount / pageSize) : 1;

  function handleSearch(e: ChangeEvent<HTMLInputElement>) {
    setSearchVal(e.target.value);
    onSearch?.(e.target.value);
  }

  function handleRowClick(row: T) {
    onRowClick?.(row);
  }

  function handleRowKeyDown(e: React.KeyboardEvent, row: T) {
    if (e.key === "Enter" || e.key === " ") handleRowClick(row);
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {searchable && (
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            data-ocid="table-search"
            type="text"
            value={searchVal}
            onChange={handleSearch}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
          />
        </div>
      )}

      <div className="rounded-xl border border-border overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "px-4 py-3 font-semibold text-muted-foreground text-left",
                      col.align === "center" && "text-center",
                      col.align === "right" && "text-right",
                      col.className,
                    )}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className="py-12 text-center">
                    <LoadingSpinner className="mx-auto" />
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="py-12 text-center text-muted-foreground"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                data.map((row) => (
                  <tr
                    data-ocid="table-row"
                    key={rowKey(row)}
                    onClick={() => handleRowClick(row)}
                    onKeyDown={(e) => handleRowKeyDown(e, row)}
                    tabIndex={onRowClick ? 0 : undefined}
                    className={cn(
                      "border-b border-border last:border-0 transition-colors hover:bg-muted/20",
                      onRowClick && "cursor-pointer",
                    )}
                  >
                    {columns.map((col) => {
                      const rawValue = (row as Record<string, unknown>)[
                        col.key
                      ];
                      return (
                        <td
                          key={col.key}
                          className={cn(
                            "px-4 py-3",
                            col.align === "center" && "text-center",
                            col.align === "right" && "text-right",
                            col.className,
                          )}
                        >
                          {col.render
                            ? col.render(rawValue, row)
                            : String(rawValue ?? "")}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {onPageChange && totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Page {page} of {totalPages}{" "}
            {totalCount !== undefined && `(${totalCount} total)`}
          </span>
          <div className="flex items-center gap-1" data-ocid="table-pagination">
            <button
              type="button"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              className="p-1.5 rounded hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              className="p-1.5 rounded hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
