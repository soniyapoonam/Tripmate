import type { Metadata } from "next";

import { BlogCard } from "@/components/shared/BlogCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { blogPosts } from "@/content/blogs";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";
import { env } from "@/lib/env";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: pageSeo.blog.title,
  description: pageSeo.blog.description,
  alternates: {
    canonical: `${env.appUrl}${ROUTES.blog}`,
  },
  openGraph: {
    title: pageSeo.blog.title,
    description: pageSeo.blog.description,
    url: `${env.appUrl}${ROUTES.blog}`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.blog.title,
    description: pageSeo.blog.description,
  },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Travel tips for smarter North India road journeys"
        description="Guides on seasons, airport transfers, booking choices, and family road-trip planning—written for real travelers."
        image={IMAGE_PROMPTS.blogBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "Blog" }]} />}
      />
      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post, index) => (
              <FadeIn key={post.slug} delay={index * 0.04}>
                <BlogCard post={post} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
