import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BlogCard } from "@/components/shared/BlogCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { blogPosts } from "@/content/blogs";
import { ROUTES } from "@/constants/routes";

export function BlogPreview() {
  return (
    <section className="bg-white section-y">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Latest from the Blog"
            title="Guides that make road travel smarter"
            description="Practical tips for airport transfers, hill seasons, and choosing the right taxi package."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.slice(0, 3).map((post, index) => (
            <FadeIn key={post.slug} delay={index * 0.05}>
              <BlogCard post={post} />
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.blog} variant="outline">
            Read All Articles
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
