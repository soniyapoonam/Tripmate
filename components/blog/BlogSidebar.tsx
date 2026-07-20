"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Card } from "@/components/ui/Card";
import {
  blogPosts,
  formatBlogDate,
  getBlogCategories,
} from "@/content/blogs";
import { ROUTES, blogPostHref } from "@/constants/routes";

export function BlogSidebar({ currentSlug }: { currentSlug?: string }) {
  const [query, setQuery] = useState("");

  const recentPosts = useMemo(
    () => blogPosts.filter((post) => post.slug !== currentSlug).slice(0, 5),
    [currentSlug],
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return blogPosts
      .filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query]);

  const categories = getBlogCategories();

  return (
    <aside className="space-y-6 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
      <Card className="shadow-soft">
        <h3 className="mb-4 text-sm font-semibold tracking-[0.12em] text-heading uppercase">
          Search
        </h3>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 z-10 size-4 -translate-y-1/2 text-paragraph"
            aria-hidden
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog posts"
            className="h-[52px] w-full rounded-[14px] border border-border bg-white py-2 pr-4 pl-11 text-base text-heading shadow-soft transition-ui placeholder:text-paragraph/70 focus:border-primary focus:shadow-medium focus:outline-none"
          />
        </div>
        {query.trim() ? (
          <ul className="mt-4 space-y-2">
            {searchResults.length ? (
              searchResults.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={blogPostHref(post.slug)}
                    className="text-sm font-medium text-heading transition-colors hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </li>
              ))
            ) : (
              <li className="text-sm text-paragraph">No articles found.</li>
            )}
          </ul>
        ) : null}
      </Card>

      <Card className="shadow-soft">
        <h3 className="mb-4 text-sm font-semibold tracking-[0.12em] text-heading uppercase">
          Recent Posts
        </h3>
        <ul className="space-y-3">
          {recentPosts.map((post) => {
            const src = post.image.src ?? `/images/blog/${post.image.fileName}`;
            return (
              <li key={post.slug}>
                <Link
                  href={blogPostHref(post.slug)}
                  className="group flex gap-3 rounded-[14px] border border-border/70 bg-white p-2.5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-medium"
                >
                  <span className="relative h-[65px] w-[90px] shrink-0 overflow-hidden rounded-[10px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={post.image.alt}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1 py-0.5">
                    <span className="line-clamp-2 text-sm font-semibold text-heading transition-colors group-hover:text-primary">
                      {post.title}
                    </span>
                    <span className="mt-1.5 block text-xs text-paragraph">
                      {formatBlogDate(post.date)}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card className="shadow-soft">
        <h3 className="mb-4 text-sm font-semibold tracking-[0.12em] text-heading uppercase">
          Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category}
              href={ROUTES.blog}
              className="rounded-full border border-border bg-section px-4 py-2 text-xs font-semibold text-heading transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
            >
              {category}
            </Link>
          ))}
        </div>
      </Card>
    </aside>
  );
}
