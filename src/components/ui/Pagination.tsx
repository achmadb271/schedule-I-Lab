import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const DEFAULT_PAGE_SIZE = 10;

export interface PaginationState<T> {
  page: number;
  setPage: (next: number) => void;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  startIndex: number; // 0-based inclusive
  endIndex: number; // 0-based exclusive
  pageItems: T[];
}

export function usePagination<T>(
  items: readonly T[],
  pageSize: number = DEFAULT_PAGE_SIZE,
  resetKey?: unknown
): PaginationState<T> {
  const [page, setPageRaw] = useState(1);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Reset to page 1 when filters/search/tabs change
  useEffect(() => {
    setPageRaw(1);
  }, [resetKey]);

  // Clamp page if filtered list shrinks
  const safePage = Math.min(Math.max(1, page), totalPages);
  useEffect(() => {
    if (page !== safePage) {
      setPageRaw(safePage);
    }
  }, [page, safePage]);

  const setPage = (next: number) => {
    setPageRaw(Math.min(Math.max(1, next), totalPages));
  };

  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  const pageItems = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex]
  );

  return {
    page: safePage,
    setPage,
    totalPages,
    pageSize,
    totalItems,
    startIndex,
    endIndex,
    pageItems,
  };
}

function getPageNumbers(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push('ellipsis');
  for (let i = left; i <= right; i += 1) {
    pages.push(i);
  }
  if (right < total - 1) pages.push('ellipsis');
  pages.push(total);

  return pages;
}

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize?: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (next: number) => void;
  itemLabel?: string;
  scrollToId?: string;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize = DEFAULT_PAGE_SIZE,
  startIndex,
  endIndex,
  onPageChange,
  itemLabel = 'data',
  scrollToId,
  className = '',
}: PaginationProps) {
  if (totalItems <= pageSize || totalPages <= 1) {
    return null;
  }

  const handleSelect = (next: number) => {
    if (next === page || next < 1 || next > totalPages) return;
    onPageChange(next);
    if (scrollToId && typeof document !== 'undefined') {
      const target = document.getElementById(scrollToId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <nav
      aria-label={`Paginasi ${itemLabel}`}
      className={`pt-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs ${className}`}
    >
      <p className="font-mono tabular-nums atlas-muted text-[11px] sm:text-xs">
        Menampilkan{' '}
        <span className="font-semibold atlas-text">
          {startIndex + 1}–{endIndex}
        </span>{' '}
        dari <span className="font-semibold atlas-text">{totalItems}</span> {itemLabel}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => handleSelect(page - 1)}
          disabled={page <= 1}
          aria-label="Halaman sebelumnya"
          className="h-8 px-2.5 rounded-lg atlas-surface border border-[var(--border-hairline)] hover:border-[var(--border-strong)] disabled:opacity-40 disabled:pointer-events-none transition inline-flex items-center gap-1 font-medium atlas-text-2 hover:text-[var(--text-primary)]"
        >
          <ChevronLeft className="w-3.5 h-3.5" strokeWidth={2} />
          <span className="hidden xs:inline sm:inline">Prev</span>
        </button>

        {/* Mobile compact indicator */}
        <span className="sm:hidden px-2.5 font-mono text-[11px] font-semibold atlas-text tabular-nums">
          {page} / {totalPages}
        </span>

        {/* Desktop / tablet page numbers */}
        <div className="hidden sm:flex items-center gap-1">
          {pageNumbers.map((num, idx) =>
            num === 'ellipsis' ? (
              <span
                key={`ellipsis-${idx}`}
                className="w-7 text-center font-mono atlas-muted select-none"
              >
                …
              </span>
            ) : (
              <button
                key={num}
                type="button"
                onClick={() => handleSelect(num)}
                aria-current={num === page ? 'page' : undefined}
                className={`min-w-[32px] h-8 px-2 rounded-lg font-mono text-xs font-semibold tabular-nums transition ${
                  num === page
                    ? 'atlas-btn-accent'
                    : 'atlas-surface border border-[var(--border-hairline)] atlas-text-2 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {num}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => handleSelect(page + 1)}
          disabled={page >= totalPages}
          aria-label="Halaman berikutnya"
          className="h-8 px-2.5 rounded-lg atlas-surface border border-[var(--border-hairline)] hover:border-[var(--border-strong)] disabled:opacity-40 disabled:pointer-events-none transition inline-flex items-center gap-1 font-medium atlas-text-2 hover:text-[var(--text-primary)]"
        >
          <span className="hidden xs:inline sm:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      </div>
    </nav>
  );
}

interface PaginatedProps<T> {
  items: readonly T[];
  pageSize?: number;
  resetKey?: unknown;
  itemLabel?: string;
  scrollToId?: string;
  className?: string;
  children: (pageItems: T[], meta: PaginationState<T>) => ReactNode;
}

export function Paginated<T>({
  items,
  pageSize = DEFAULT_PAGE_SIZE,
  resetKey,
  itemLabel = 'data',
  scrollToId,
  className,
  children,
}: PaginatedProps<T>) {
  const pager = usePagination(items, pageSize, resetKey);
  return (
    <>
      {children(pager.pageItems, pager)}
      <Pagination
        page={pager.page}
        totalPages={pager.totalPages}
        totalItems={pager.totalItems}
        pageSize={pager.pageSize}
        startIndex={pager.startIndex}
        endIndex={pager.endIndex}
        onPageChange={pager.setPage}
        itemLabel={itemLabel}
        scrollToId={scrollToId}
        className={className}
      />
    </>
  );
}
