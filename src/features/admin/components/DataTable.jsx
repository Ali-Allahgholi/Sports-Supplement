import React, { useMemo, useState, useEffect } from "react";
import { Search, ChevronRight, ChevronLeft } from "lucide-react";
import EmptyState from "./EmptyState";

export default function DataTable({
  columns = [],
  rows = [],
  keyField = "id",
  searchPlaceholder = "جستجو...",
  searchFields = [],
  filterSlot = null,
  toolbarRight = null,
  pageSize = 8,
  loading = false,
  emptyTitle = "موردی یافت نشد",
  emptyDescription = "داده‌ای برای نمایش وجود ندارد.",
}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => {
      if (searchFields.length === 0) {
        return JSON.stringify(row).toLowerCase().includes(q);
      }
      return searchFields.some((field) => {
        const val = typeof field === "function" ? field(row) : row[field];
        const text = Array.isArray(val) ? val.join(" ") : String(val ?? "");
        return text.toLowerCase().includes(q);
      });
    });
  }, [rows, query, searchFields]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));

  useEffect(() => {
    setPage(1);
  }, [query, rows.length]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const currentRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C949C]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-xl border border-[#2B343D] bg-[#141B22] py-2.5 pr-9 pl-3 text-xs text-[#F6EBD3] placeholder-[#8C949C]/80 outline-none transition focus:border-[#F25A2B]/60"
            />
          </div>
          {filterSlot}
        </div>
        {toolbarRight && <div className="shrink-0">{toolbarRight}</div>}
      </div>

      {/* Table container */}
      <div className="overflow-hidden rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22]">
        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-12 animate-pulse rounded-xl bg-[#2B343D]/40"
              />
            ))}
          </div>
        ) : currentRows.length === 0 ? (
          <div className="p-4">
            <EmptyState title={emptyTitle} description={emptyDescription} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-right text-xs">
              <thead>
                <tr className="border-b border-[#2B343D] bg-[#161D25]/80 text-[#8C949C]">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={`px-4 py-3.5 font-semibold whitespace-nowrap ${col.headerClassName || ""}`}
                    >
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2B343D]/60">
                {currentRows.map((row) => (
                  <tr
                    key={row[keyField]}
                    className="transition-colors hover:bg-[#2B343D]/25"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-4 py-3.5 align-middle text-[#F6EBD3] ${col.cellClassName || ""}`}
                      >
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && filteredRows.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#2B343D] bg-[#141B22]/80 px-4 py-3 text-[11px] text-[#8C949C] sm:flex-row">
            <span>
              نمایش{" "}
              <strong className="text-[#F6EBD3]">
                {((page - 1) * pageSize + 1).toLocaleString("fa-IR")}
              </strong>{" "}
              تا{" "}
              <strong className="text-[#F6EBD3]">
                {Math.min(page * pageSize, filteredRows.length).toLocaleString(
                  "fa-IR"
                )}
              </strong>{" "}
              از{" "}
              <strong className="text-[#F6EBD3]">
                {filteredRows.length.toLocaleString("fa-IR")}
              </strong>{" "}
              مورد
            </span>

            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#1C252E] text-[#F6EBD3] transition hover:border-[#F25A2B]/50 disabled:opacity-40"
                  aria-label="صفحه قبلی"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="px-2 font-semibold text-[#F6EBD3]">
                  {page.toLocaleString("fa-IR")} /{" "}
                  {totalPages.toLocaleString("fa-IR")}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#1C252E] text-[#F6EBD3] transition hover:border-[#F25A2B]/50 disabled:opacity-40"
                  aria-label="صفحه بعدی"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
