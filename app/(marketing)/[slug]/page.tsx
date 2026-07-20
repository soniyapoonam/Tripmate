import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogHtmlContent } from "@/components/blog/BlogHtmlContent";
import { BlogImage } from "@/components/blog/BlogImage";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { Container } from "@/components/ui/Container";
import {
  blogPosts,
  formatBlogDate,
  getBlogBySlug,
  getBlogPostHref,
} from "@/content/blogs";
import { env } from "@/lib/env";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  const url = `${env.appUrl}${getBlogPostHref(post.slug)}`;
  const imageUrl = post.image.src
    ? `${env.appUrl}${post.image.src}`
    : `${env.appUrl}/images/og-default.png`;

  return {
    title: `${post.title} | TripMate Travels`,
    description: post.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
      images: [{ url: imageUrl, alt: post.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const url = `${env.appUrl}${getBlogPostHref(post.slug)}`;
  const imageUrl = post.image.src
    ? `${env.appUrl}${post.image.src}`
    : `${env.appUrl}/images/og-default.png`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: [imageUrl],
    author: {
      "@type": "Organization",
      name: "TripMate Travels",
    },
    publisher: {
      "@type": "Organization",
      name: "TripMate Travels",
      url: env.appUrl,
    },
    mainEntityOfPage: url,
    url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="bg-white">
        <section className="bg-section py-10 md:py-14">
          <Container>
            <div className="grid gap-10 lg:grid-cols-10 lg:gap-12">
              <div className="lg:col-span-7">
                <FadeIn>
                  <BlogImage image={post.image} priority detail />
                  <h1 className="blog-detail-title mt-8 mb-4 font-bold text-heading">
                    {post.title}
                  </h1>
                  <p className="blog-detail-date mb-8">{formatBlogDate(post.date)}</p>
                  <BlogHtmlContent html={post.htmlContent} />
                </FadeIn>
              </div>
              <div className="lg:col-span-3">
                <BlogSidebar currentSlug={post.slug} />
              </div>
            </div>
          </Container>
        </section>
      </article>
      <CtaBanner title="Turn this guide into a confirmed trip plan" />
    </>
  );
}
