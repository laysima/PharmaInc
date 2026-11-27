"use client";

import NextLink from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  query?: string;
}

const hrefFor = (page: number, query?: string) => {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));
  const s = params.toString();
  return s ? `/shop?${s}` : "/shop";
};

export default function PaginationControls({ page, totalPages, query }: PaginationControlsProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const base =
    "grid h-11 min-w-[2.75rem] place-items-center rounded-full px-3 text-[15px] font-semibold transition-colors duration-150";

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      {page > 1 ? (
        <NextLink href={hrefFor(page - 1, query)} aria-label="Previous page" className={`${base} bg-mint text-brand-800 hover:bg-brand-100`}>
          <FiChevronLeft aria-hidden />
        </NextLink>
      ) : (
        <span aria-hidden className={`${base} bg-mint text-brand-800 opacity-40`}>
          <FiChevronLeft />
        </span>
      )}
      {pages.map((p) => (
        <NextLink
          key={p}
          href={hrefFor(p, query)}
          aria-current={p === page ? "page" : undefined}
          className={`${base} ${p === page ? "bg-brand-600 text-white" : "text-brand-800 hover:bg-mint"}`}
        >
          {p}
        </NextLink>
      ))}
      {page < totalPages ? (
        <NextLink href={hrefFor(page + 1, query)} aria-label="Next page" className={`${base} bg-mint text-brand-800 hover:bg-brand-100`}>
          <FiChevronRight aria-hidden />
        </NextLink>
      ) : (
        <span aria-hidden className={`${base} bg-mint text-brand-800 opacity-40`}>
          <FiChevronRight />
        </span>
      )}
    </nav>
  );
}
