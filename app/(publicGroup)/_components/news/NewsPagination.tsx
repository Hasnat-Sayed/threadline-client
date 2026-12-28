import { buttonVariants } from "@/components/ui/button";
import { LinkSpinner } from "@/components/ui/shared/link-spinner";
import { IMeta } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";

type NewsPaginationProps = {
  meta: IMeta;
  // URL-er bortoman query (searchTerm, tags, sortBy...): page link-e egulo rekhe dite hobe
  query?: { [key: string]: string | string[] | undefined };
  basePath: string; // jemon "/premium"
};

// Kon page number gulo dekhabo. Onek page hole majhe "..." diye chhoto kori.
// Udaharon (total 10):  current 1 -> [1, 2, "...", 10]
//                       current 5 -> [1, "...", 4, 5, 6, "...", 10]
function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1); // [1, 2, ..., total]
  }

  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("...");

  pages.push(total);
  return pages;
}

// Ager shob filter rekhe shudhu "page" bodle link banai
function buildPageHref(
  basePath: string,
  query: NewsPaginationProps["query"],
  page: number,
) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query ?? {})) {
    if (typeof value === "string") params.set(key, value);
  }

  if (page > 1) {
    params.set("page", String(page));
  } else {
    params.delete("page"); // page 1 hole URL porishkar: /premium
  }

  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

// Server Component: no hooks here, it only changes the page with <Link>
export function NewsPagination({ meta, query, basePath }: NewsPaginationProps) {
  const { page, limit, total, totalPages } = meta;

  if (totalPages <= 1) return null; // ek page hole pagination dekhanor dorkar nei

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const isFirst = page <= 1;
  const isLast = page >= totalPages;

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between"
    >
      <p className="text-sm text-muted-foreground">
        Showing {from}–{to} of {total}
      </p>

      <div className="flex items-center gap-1">
        {/* Previous */}
        {isFirst ? (
          <span
            aria-disabled="true"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "pointer-events-none opacity-50")}
          >
            <ChevronLeftIcon data-icon="inline-start" />
            Prev
          </span>
        ) : (
          <Link
            href={buildPageHref(basePath, query, page - 1)}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <LinkSpinner>
              <ChevronLeftIcon data-icon="inline-start" />
            </LinkSpinner>
            Prev
          </Link>
        )}

        {/* Page numbers */}
        {getPageNumbers(page, totalPages).map((item, index) =>
          item === "..." ? (
            <span key={`dots-${index}`} className="px-2 text-sm text-muted-foreground">
              …
            </span>
          ) : (
            <Link
              key={item}
              href={buildPageHref(basePath, query, item)}
              aria-current={item === page ? "page" : undefined}
              className={buttonVariants({
                variant: item === page ? "default" : "ghost",
                size: "icon-sm",
              })}
            >
              <LinkSpinner>{item}</LinkSpinner>
            </Link>
          ),
        )}

        {/* Next */}
        {isLast ? (
          <span
            aria-disabled="true"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "pointer-events-none opacity-50")}
          >
            Next
            <ChevronRightIcon data-icon="inline-end" />
          </span>
        ) : (
          <Link
            href={buildPageHref(basePath, query, page + 1)}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Next
            <LinkSpinner>
              <ChevronRightIcon data-icon="inline-end" />
            </LinkSpinner>
          </Link>
        )}
      </div>
    </nav>
  );
}
