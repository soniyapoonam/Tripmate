import { cn } from "@/utils/cn";

export function BlogHtmlContent({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={cn("blog-prose text-paragraph", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
