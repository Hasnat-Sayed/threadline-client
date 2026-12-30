"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IPost } from "@/lib/types";
import { useState } from "react";
import { ManagePostRow } from "./ManagePostRow";

const POSTS_PER_STEP = 10;

const FILTERS: { label: string; matches: (post: IPost) => boolean }[] = [
  { label: "All", matches: () => true },
  { label: "Published", matches: (post) => post.status === "PUBLISHED" },
  { label: "Draft", matches: (post) => post.status === "DRAFT" },
  { label: "Archived", matches: (post) => post.status === "ARCHIVED" },
  { label: "Premium", matches: (post) => post.isPremium },
  { label: "Featured", matches: (post) => post.isFeatured },
];

const SORTS: { label: string; compare: (a: IPost, b: IPost) => number }[] = [
  {
    label: "Newest first",
    compare: (a, b) => b.createdAt.localeCompare(a.createdAt),
  },
  {
    label: "Oldest first",
    compare: (a, b) => a.createdAt.localeCompare(b.createdAt),
  },
  { label: "Most viewed", compare: (a, b) => b.views - a.views },
];

// Every post is already in the browser, so search, filter and sort need no new request
export function ManagePostsBrowser({ posts }: { posts: IPost[] }) {
  const [filterLabel, setFilterLabel] = useState("All");
  const [sortLabel, setSortLabel] = useState(SORTS[0].label);
  const [search, setSearch] = useState("");
  const [shownCount, setShownCount] = useState(POSTS_PER_STEP);

  const filter = FILTERS.find((item) => item.label === filterLabel)!;
  const sort = SORTS.find((item) => item.label === sortLabel)!;
  const term = search.trim().toLowerCase();

  const matchingPosts = posts
    .filter(
      (post) =>
        filter.matches(post) &&
        (post.title.toLowerCase().includes(term) ||
          post.author?.name.toLowerCase().includes(term)),
    )
    .sort(sort.compare);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <Button
              key={item.label}
              size="sm"
              variant={item === filter ? "default" : "outline"}
              aria-pressed={item === filter}
              onClick={() => {
                setFilterLabel(item.label);
                setShownCount(POSTS_PER_STEP);
              }}
            >
              {item.label} ({posts.filter(item.matches).length})
            </Button>
          ))}
        </div>
        <div className="flex gap-3">
          <Input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShownCount(POSTS_PER_STEP);
            }}
            placeholder="Search by title or author..."
            aria-label="Search posts by title or author"
            className="sm:max-w-sm"
          />
          <select
            value={sortLabel}
            onChange={(e) => setSortLabel(e.target.value)}
            aria-label="Sort posts"
            className="h-9 shrink-0 rounded-3xl border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:ml-auto"
          >
            {SORTS.map((item) => (
              <option key={item.label}>{item.label}</option>
            ))}
          </select>
        </div>
      </div>

      {matchingPosts.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No posts match this search.
        </p>
      ) : (
        <ul className="divide-y rounded-2xl border">
          {matchingPosts.slice(0, shownCount).map((post) => (
            <ManagePostRow key={post.id} post={post} />
          ))}
        </ul>
      )}

      {matchingPosts.length > shownCount && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => setShownCount(shownCount + POSTS_PER_STEP)}
          >
            Show more ({matchingPosts.length - shownCount} left)
          </Button>
        </div>
      )}
    </div>
  );
}
