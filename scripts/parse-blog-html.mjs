import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const liveDir = path.join(__dirname, "../.tmp-live");
const imgDir = path.join(__dirname, "../public/images/blog");
fs.mkdirSync(imgDir, { recursive: true });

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
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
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

function decode(s = "") {
  return s
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&#8211;/g, "–")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function fetchBuffer(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "TripMateContentSync/1.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchBuffer(res.headers.location).then(resolve, reject);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      })
      .on("error", reject);
  });
}

function paragraphsFromBody(text) {
  // Keep content between first meaningful heading/body and footer noise
  const startMarkers = [
    "Discover why",
    "Make your family",
    "As summer",
    "While public",
    "Chandigarh, known",
    "Whether it's",
    "Whether it is",
    "Discover expert",
    "Cab vs",
    "Hill stations",
    "Traveling",
    "When planning",
    "North India",
  ];
  let start = 0;
  for (const m of startMarkers) {
    const i = text.indexOf(m);
    if (i >= 0) {
      start = i;
      break;
    }
  }
  let end = text.length;
  for (const m of ["TripMate Travels has been a trusted", "Explore\n", "Office Address", "Leave this field"]) {
    const i = text.indexOf(m, start + 50);
    if (i > start) end = Math.min(end, i);
  }
  return text
    .slice(start, end)
    .split(/\n\n+/)
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter((p) => p.length > 40 && !p.startsWith("- Home") && !p.includes("Cancel Preloader"));
}

const blogListHtml = fs.readFileSync(path.join(liveDir, "blog.html"), "utf8");
const listImages = {};
for (const m of blogListHtml.matchAll(
  /href="https:\/\/tripmatetravels\.in\/([^"/]+)\/?"[\s\S]{0,400}?src="(https:\/\/tripmatetravels\.in\/wp-content\/uploads\/[^"]+)"/g,
)) {
  listImages[m[1]] = m[2];
}
// alternate pattern: image first
for (const m of blogListHtml.matchAll(
  /src="(https:\/\/tripmatetravels\.in\/wp-content\/uploads\/[^"]+)"[\s\S]{0,400}?href="https:\/\/tripmatetravels\.in\/([^"/]+)\/?"/g,
)) {
  if (!listImages[m[2]]) listImages[m[2]] = m[1];
}

const files = fs.readdirSync(liveDir).filter((f) => f.endsWith(".html") && !["blog.html", "terms-and-conditions.html", "privacy-and-policy.html"].includes(f));
const posts = [];

for (const file of files) {
  const slug = file.replace(/\.html$/, "");
  const html = fs.readFileSync(path.join(liveDir, file), "utf8");
  const title = decode(
    html.match(/property="og:title" content="([^"]+)"/i)?.[1] ||
      html.match(/<title>([^<]+)<\/title>/i)?.[1] ||
      "",
  )
    .replace(/\s*-\s*TripMate Travels\s*$/i, "")
    .replace(/\s*\|\s*TripMate Travels\s*$/i, "")
    .trim();
  const description = decode(
    html.match(/property="og:description" content="([^"]+)"/i)?.[1] ||
      html.match(/name="description" content="([^"]+)"/i)?.[1] ||
      "",
  );
  const date = (html.match(/property="article:published_time" content="([^"]+)"/i)?.[1] || "").slice(0, 10);

  let imageUrl = listImages[slug];
  if (!imageUrl) {
    const imgs = [...html.matchAll(/https:\/\/tripmatetravels\.in\/wp-content\/uploads\/[^"'\s]+/g)].map((m) => m[0]);
    imageUrl = imgs.find((u) => !/logo|icon|favicon|TripMate-Logo/i.test(u));
  }

  // Elementor post content widgets
  let bodyHtml = "";
  const widgetMatches = [
    ...html.matchAll(
      /elementor-widget-theme-post-content[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>\s*<\/div>/gi,
    ),
    ...html.matchAll(/data-widget_type="theme-post-content\.default"[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>/gi),
    ...html.matchAll(/class="[^"]*elementor-widget-text-editor[^"]*"[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>/gi),
  ];
  bodyHtml = widgetMatches.map((m) => m[1]).join("\n");
  if (!bodyHtml || stripTags(bodyHtml).length < 200) {
    // fallback: take largest text-ish chunk from article-ish region
    const text = stripTags(html);
    bodyHtml = text;
  }

  const text = stripTags(bodyHtml);
  const paragraphs = paragraphsFromBody(text);

  let localFile = "";
  if (imageUrl) {
    const ext = path.extname(new URL(imageUrl).pathname) || ".jpg";
    localFile = `${slug}${ext}`;
    const dest = path.join(imgDir, localFile);
    if (!fs.existsSync(dest)) {
      console.log("Downloading", imageUrl);
      try {
        const buf = await fetchBuffer(imageUrl);
        fs.writeFileSync(dest, buf);
      } catch (e) {
        console.log("IMG FAIL", slug, e.message);
        localFile = "";
      }
    } else {
      console.log("IMG exists", localFile);
    }
  }

  posts.push({
    slug,
    title,
    description,
    date,
    imageUrl,
    localImage: localFile ? `/images/blog/${localFile}` : "",
    paragraphs,
    bodyPreview: paragraphs.slice(0, 2),
  });
  console.log(slug, "paras", paragraphs.length, "img", !!localFile);
}

fs.writeFileSync(path.join(liveDir, "posts-rich.json"), JSON.stringify(posts, null, 2));
console.log("Wrote posts-rich.json");
