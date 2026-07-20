import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export interface PagePlaceholderProps {
  title: string;
  description?: string;
}

/**
 * Temporary shell content for routes that are not built yet.
 * Business page content will replace these placeholders in later phases.
 */
export function PagePlaceholder({
  title,
  description = "This page structure is ready. Full content will be added in a later phase.",
}: PagePlaceholderProps) {
  return (
    <section className="bg-section py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">
            Coming soon
          </Badge>
          <h1 className="text-desktop-heading mb-4 font-bold text-heading">{title}</h1>
          <p className="text-lg text-paragraph">{description}</p>
        </div>
      </Container>
    </section>
  );
}
