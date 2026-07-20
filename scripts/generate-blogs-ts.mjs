import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const posts = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../.tmp-live/posts-rich.json"), "utf8"),
);

const categories = {
  "cab-vs-self-drive-why-professional-taxi-services-are-better-for-hill-stations": "Hill Stations",
  "how-taxi-travel-can-make-your-family-vacation-stress-free-tripmate-travels": "Family Travel",
  "beat-the-heat-scenic-road-trips-from-delhi-to-the-mountains-with-tripmate-travels": "Road Trips",
  "why-hiring-a-taxi-is-the-best-way-to-explore-north-india-tripmate-travels": "Travel Tips",
  "one-way-taxi-service-from-chandigarh-convenient-cost-effective-travel": "Booking Guide",
  "best-taxi-services-in-mohali-for-a-hassle-free-travel-experience": "Local Travel",
  "tips-for-booking-reliable-taxi-services-in-mohali": "Booking Guide",
};

const imageOverrides = {
  "tips-for-booking-reliable-taxi-services-in-mohali":
    "/images/blog/tips-for-booking-reliable-taxi-services-in-mohali.jpg",
};

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

function readingTime(paras) {
  const words = paras.join(" ").split(/\s+/).length;
  return `${Math.max(3, Math.round(words / 200))} min`;
}

const ordered = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

const items = ordered.map((post) => {
  const paragraphs = post.paragraphs.filter(
    (p) => !/Designed and Developed by Olam/i.test(p) && p.trim().length > 0,
  );
  const localImage =
    imageOverrides[post.slug] ||
    post.localImage.replace(/\.css$/, ".jpg");
  const fileName = path.basename(localImage);
  const title = post.title
    .replace(/\s*:\s*TripMate Travels\s*$/i, "")
    .replace(/\s*-\s*TripMate Travels\s*$/i, "")
    .trim();
  let excerpt = post.description || "";
  if (!excerpt || excerpt.length > 220 || /What is a One-Way Taxi Service\?A$/i.test(excerpt)) {
    excerpt = paragraphs[0] || excerpt;
  }
  if (excerpt.length > 240) excerpt = `${excerpt.slice(0, 237).trim()}...`;

  return `  {
    slug: ${JSON.stringify(post.slug)},
    title: ${JSON.stringify(title)},
    excerpt: ${JSON.stringify(excerpt)},
    category: ${JSON.stringify(categories[post.slug] || "Travel Tips")},
    date: ${JSON.stringify(post.date)},
    readingTime: ${JSON.stringify(readingTime(paragraphs))},
    content: [
${paragraphs.map((p) => `      ${JSON.stringify(p)},`).join("\n")}
    ],
    image: {
      id: ${JSON.stringify(`blog-${post.slug.slice(0, 24)}`)},
      fileName: ${JSON.stringify(fileName)},
      src: ${JSON.stringify(localImage)},
      alt: ${JSON.stringify(title)},
      aspectRatio: "16:9",
      prompt: ${JSON.stringify(`Featured image from TripMate Travels blog: ${title}`)},
      negativePrompt: "watermark, fake generated text",
    },
  }`;
});

const out = `import type { BlogPost } from "@/content/types";

export const blogPosts: BlogPost[] = [
${items.join(",\n")}
];

export function getBlogBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
`;

fs.writeFileSync(path.join(__dirname, "../content/blogs.ts"), out);
console.log("Wrote blogs.ts with", ordered.length, "posts");
