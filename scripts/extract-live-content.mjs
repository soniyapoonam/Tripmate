import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "../.tmp-live");
fs.mkdirSync(outDir, { recursive: true });

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "TripMateContentSync/1.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchText(res.headers.location).then(resolve, reject);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      })
      .on("error", reject);
  });
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/h[1-6]>/gi, "\n\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<li[^>]*>/gi, "- ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function extractMain(html) {
  const patterns = [
    /class="[^"]*entry-content[^"]*"[\s\S]*?>([\s\S]*?)<\/div>\s*<\/div>/i,
    /class="elementor-widget-theme-post-content"[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>/i,
    /<div class="[^"]*ast-article-single[^"]*"[\s\S]*?>([\s\S]*?)<footer/i,
    /<article[\s\S]*?>([\s\S]*?)<\/article>/i,
  ];
  for (const p of patterns) {
    const m = html.match(p);
    if (m?.[1] && stripTags(m[1]).length > 200) return m[1];
  }
  return null;
}

const blogSlugs = [
  "cab-vs-self-drive-why-professional-taxi-services-are-better-for-hill-stations",
  "how-taxi-travel-can-make-your-family-vacation-stress-free-tripmate-travels",
  "beat-the-heat-scenic-road-trips-from-delhi-to-the-mountains-with-tripmate-travels",
  "why-hiring-a-taxi-is-the-best-way-to-explore-north-india-tripmate-travels",
  "one-way-taxi-service-from-chandigarh-convenient-cost-effective-travel",
  "best-taxi-services-in-mohali-for-a-hassle-free-travel-experience",
  "tips-for-booking-reliable-taxi-services-in-mohali",
];

const results = {};

for (const page of ["terms-and-conditions", "privacy-and-policy", "blog"]) {
  const url = `https://tripmatetravels.in/${page}/`;
  console.log("Fetching", url);
  const html = await fetchText(url);
  fs.writeFileSync(path.join(outDir, `${page}.html`), html);
  if (page !== "blog") {
    const main = extractMain(html);
    const text = main ? stripTags(main) : stripTags(html);
    fs.writeFileSync(path.join(outDir, `${page}.txt`), text);
    results[page] = text.slice(0, 500);
    console.log(page, "chars", text.length);
  }
}

const posts = [];
for (const slug of blogSlugs) {
  const url = `https://tripmatetravels.in/${slug}/`;
  console.log("Fetching", url);
  let html;
  try {
    html = await fetchText(url);
  } catch (e) {
    console.log("FAIL", slug, e.message);
    continue;
  }
  if (html.includes("Page Not Found") || html.includes("404")) {
    // still may be soft 404
  }
  fs.writeFileSync(path.join(outDir, `${slug}.html`), html);
  const title =
    html.match(/property="og:title" content="([^"]+)"/i)?.[1] ||
    html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").trim();
  const description =
    html.match(/property="og:description" content="([^"]+)"/i)?.[1] ||
    html.match(/name="description" content="([^"]+)"/i)?.[1];
  const image =
    html.match(/property="og:image" content="([^"]+)"/i)?.[1] ||
    html.match(/rel="image_src" href="([^"]+)"/i)?.[1];
  const date =
    html.match(/property="article:published_time" content="([^"]+)"/i)?.[1] ||
    html.match(/datetime="([^"]+)"/i)?.[1];
  const main = extractMain(html);
  const body = main ? stripTags(main) : "";
  const post = {
    slug,
    title: title?.replace(/&#8211;/g, "–").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(),
    description: description?.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(),
    image,
    date: date?.slice(0, 10),
    body,
  };
  posts.push(post);
  console.log("OK", slug, !!title, !!image, body.length);
}

fs.writeFileSync(path.join(outDir, "posts.json"), JSON.stringify(posts, null, 2));
fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(results, null, 2));
console.log("Done ->", outDir);
