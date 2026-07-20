import Link from "next/link";

import { BlogImage } from "@/components/blog/BlogImage";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatBlogDate, getBlogPostHref } from "@/content/blogs";
import type { BlogPost } from "@/content/types";

export function BlogCard({ post }: { post: BlogPost }) {
  const href = getBlogPostHref(post.slug);

  return (
    <Card hoverable padding="none" className="overflow-hidden">
      <Link href={href} className="block">
        <BlogImage image={post.image} className="min-h-[190px] rounded-none" />
      </Link>
      <div className="p-6">
        <div className="mb-3 flex items-center gap-3">
          <Badge variant="secondary">{post.category}</Badge>
          <span className="text-xs text-paragraph">{formatBlogDate(post.date)}</span>
        </div>
        <h3 className="mb-3 text-xl font-semibold text-heading">
          <Link href={href} className="transition-colors duration-300 hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mb-5 text-sm text-paragraph">{post.excerpt}</p>
        <Link href={href} className="text-sm font-semibold text-primary hover:underline">
          Read more
        </Link>
      </div>
    </Card>
  );
}
