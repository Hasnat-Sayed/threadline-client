"use client"

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateSearchParams } from "@/hooks/useUpdateSearchParams";
import { LoaderCircleIcon, TagIcon, XIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

const SORT_OPTIONS = [
  { label: "Newest first", value: "createdAt-desc" },
  { label: "Oldest first", value: "createdAt-asc" },
  { label: "Most viewed", value: "views-desc" },
  { label: "Title (A-Z)", value: "title-asc" },
];

const DEFAULT_SORT = "createdAt-desc";

export function NewsFilters() {
  const searchParams = useSearchParams();
  const { updateParams, isPending } = useUpdateSearchParams();

  // Page load-er somoy URL-e ja ache, seta diye state shuru kori
  // (refresh dileo filter hariye jabe na).
  const [tags, setTags] = useState(searchParams.get("tags") ?? "");
  const [featuredOnly, setFeaturedOnly] = useState(
    searchParams.get("isFeatured") === "true",
  );
  const [sort, setSort] = useState(
    searchParams.get("sortBy")
      ? `${searchParams.get("sortBy")}-${searchParams.get("sortOrder") ?? "desc"}`
      : DEFAULT_SORT,
  );

  // NewsSearchBar-er moto same debounce timer
  const tagsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1) Tags: typing hoy, tai debounce kori (500ms)
  const handleTagsChange = (value: string) => {
    setTags(value);

    if (tagsTimerRef.current) {
      clearTimeout(tagsTimerRef.current);
    }

    tagsTimerRef.current = setTimeout(() => {
      // "react, prisma , " -> "react,prisma"
      const cleaned = value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .join(",");

      updateParams({ tags: cleaned || null });
    }, 500);
  };

  // 2) Featured checkbox: ek click = ek bar, tai debounce lage na
  const handleFeaturedChange = (checked: boolean) => {
    setFeaturedOnly(checked);
    // Backend Boolean("false") ke-o true dhore, tai "false" pathai na, param tai muche feli
    updateParams({ isFeatured: checked ? "true" : null });
  };

  // 3) Sort dropdown
  const handleSortChange = (value: string) => {
    setSort(value);

    if (value === DEFAULT_SORT) {
      // default sort hole URL porishkar rakhi
      updateParams({ sortBy: null, sortOrder: null });
      return;
    }

    const [sortBy, sortOrder] = value.split("-");
    updateParams({ sortBy, sortOrder });
  };

  // 4) Clear: shob filter reset (search term ta rekhe dei)
  const hasActiveFilters = tags !== "" || featuredOnly || sort !== DEFAULT_SORT;

  const handleClear = () => {
    if (tagsTimerRef.current) {
      clearTimeout(tagsTimerRef.current); // pending tag update thakle bad
    }
    setTags("");
    setFeaturedOnly(false);
    setSort(DEFAULT_SORT);
    updateParams({ tags: null, isFeatured: null, sortBy: null, sortOrder: null });
  };

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center">
      {/* Tags input */}
      <div className="relative w-full sm:max-w-xs">
        <TagIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={tags}
          onChange={(e) => handleTagsChange(e.target.value)}
          placeholder="Tags, e.g. nextjs, prisma"
          aria-label="Filter by tags"
          className="pl-9"
        />
      </div>

      {/* Featured checkbox */}
      <Label className="cursor-pointer whitespace-nowrap">
        <Checkbox
          className="border-muted-foreground"
          checked={featuredOnly}
          onCheckedChange={(checked) => handleFeaturedChange(checked === true)}
        />
        Featured only
      </Label>

      {/* Sort dropdown */}
      <select
        value={sort}
        onChange={(e) => handleSortChange(e.target.value)}
        aria-label="Sort news"
        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:ml-auto"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {isPending && (
        <LoaderCircleIcon
          aria-label="Loading"
          className="size-4 shrink-0 animate-spin text-primary"
        />
      )}

      {/* Clear button: shudhu kono filter active thaklei dekhabe */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={handleClear}>
          <XIcon data-icon="inline-start" />
          Clear
        </Button>
      )}
    </div>
  );
}
