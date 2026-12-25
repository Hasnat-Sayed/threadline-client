"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IPost } from "@/lib/types";
import { useState } from "react";
import { MyPostCard } from "./MyPostCard";

const filters = ["ALL", "PUBLISHED", "DRAFT", "ARCHIVED", "PREMIUM"] as const;
type Filter = (typeof filters)[number];

const matchesFilter = (post: IPost, filter: Filter) => {
  if (filter === "ALL") return true;
  if (filter === "PREMIUM") return post.isPremium;
  return post.status === filter;
};

// Shob post age thekei browser-e ache, tai search/filter-e notun request lage na
export function MyPostsBrowser({ posts }: { posts: IPost[] }) {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [search, setSearch] = useState("");

  const visiblePosts = posts.filter(
    (post) =>
      matchesFilter(post, filter) &&
      post.title.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={filter === item ? "default" : "outline"}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0) + item.slice(1).toLowerCase()} (
              {posts.filter((post) => matchesFilter(post, item)).length})
            </Button>
          ))}
        </div>
        <Input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search my posts..."
          aria-label="Search my posts"
          className="lg:max-w-64"
        />
      </div>

      {visiblePosts.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No posts match this filter.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <MyPostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
