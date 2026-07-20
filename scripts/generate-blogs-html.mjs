import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlDir = path.join(__dirname, "../.tmp-blog-html");
const blogsPath = path.join(__dirname, "../content/blogs.ts");

// Keep existing metadata from current blogs.ts via eval-ish parse
const existing = fs.readFileSync(blogsPath, "utf8");
const slugOrder = [
  "tips-for-booking-reliable-taxi-services-in-mohali",
  "cab-vs-self-drive-why-professional-taxi-services-are-better-for-hill-stations",
  "how-taxi-travel-can-make-your-family-vacation-stress-free-tripmate-travels",
  "beat-the-heat-scenic-road-trips-from-delhi-to-the-mountains-with-tripmate-travels",
  "why-hiring-a-taxi-is-the-best-way-to-explore-north-india-tripmate-travels",
  "one-way-taxi-service-from-chandigarh-convenient-cost-effective-travel",
  "best-taxi-services-in-mohali-for-a-hassle-free-travel-experience",
];

function extractBlock(slug) {
  const re = new RegExp(
    `\\{\\s*slug:\\s*"${slug}"[\\s\\S]*?negativePrompt:\\s*"[^"]*",\\s*\\},\\s*\\}`,
  );
  const m = existing.match(re);
  if (!m) throw new Error("Missing block " + slug);
  return m[0];
}

function getField(block, field) {
  const m = block.match(new RegExp(`${field}:\\s*"((?:\\\\.|[^"\\\\])*)"`));
  return m ? m[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\") : "";
}

function escapeTemplate(html) {
  return html.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

const posts = slugOrder.map((slug) => {
  const block = extractBlock(slug);
  const html = fs.readFileSync(path.join(htmlDir, `${slug}.html`), "utf8").trim();
  return {
    slug,
    title: getField(block, "title"),
    excerpt: getField(block, "excerpt"),
    category: getField(block, "category"),
    date: getField(block, "date"),
    image: {
      id: getField(block, "id"),
      fileName: getField(block, "fileName"),
      src: getField(block, "src"),
      alt: getField(block, "alt"),
      aspectRatio: getField(block, "aspectRatio") || "16:9",
      prompt: getField(block, "prompt"),
      negativePrompt: getField(block, "negativePrompt"),
    },
    html,
  };
});

const out = `import type { BlogPost } from "@/content/types";

export const blogPosts: BlogPost[] = [
${posts
  .map(
    (p) => `  {
    slug: ${JSON.stringify(p.slug)},
    title: ${JSON.stringify(p.title)},
    excerpt: ${JSON.stringify(p.excerpt)},
    category: ${JSON.stringify(p.category)},
    date: ${JSON.stringify(p.date)},
    htmlContent: \`${escapeTemplate(p.html)}\`,
    image: {
      id: ${JSON.stringify(p.image.id)},
      fileName: ${JSON.stringify(p.image.fileName)},
      src: ${JSON.stringify(p.image.src)},
      alt: ${JSON.stringify(p.image.alt)},
      aspectRatio: ${JSON.stringify(p.image.aspectRatio)},
      prompt: ${JSON.stringify(p.image.prompt)},
      negativePrompt: ${JSON.stringify(p.image.negativePrompt)},
    },
  }`,
  )
  .join(",\n")}
];

export function getBlogBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogCategories() {
  return [...new Set(blogPosts.map((post) => post.category))];
}

export function formatBlogDate(date: string) {
  const parsed = new Date(\`\${date}T12:00:00\`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getBlogPostHref(slug: string) {
  return \`/\${slug}\`;
}
`;

fs.writeFileSync(blogsPath, out);
console.log("Wrote", blogsPath, "posts", posts.length);
