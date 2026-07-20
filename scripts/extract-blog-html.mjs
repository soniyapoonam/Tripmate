import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "../.tmp-blog-html");
fs.mkdirSync(outDir, { recursive: true });

const slugs = [
  "tips-for-booking-reliable-taxi-services-in-mohali",
  "cab-vs-self-drive-why-professional-taxi-services-are-better-for-hill-stations",
  "how-taxi-travel-can-make-your-family-vacation-stress-free-tripmate-travels",
  "beat-the-heat-scenic-road-trips-from-delhi-to-the-mountains-with-tripmate-travels",
  "why-hiring-a-taxi-is-the-best-way-to-explore-north-india-tripmate-travels",
  "one-way-taxi-service-from-chandigarh-convenient-cost-effective-travel",
  "best-taxi-services-in-mohali-for-a-hassle-free-travel-experience",
];

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "TripMateBlogSync/1.0" } }, (res) => {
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

function cleanHtml(html) {
  let body = "";
  const patterns = [
    /data-widget_type="theme-post-content\.default"[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>\s*<\/div>/i,
    /elementor-widget-theme-post-content[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>\s*<\/div>/i,
    /class="[^"]*elementor-widget-text-editor[^"]*"[\s\S]*?<div class="elementor-widget-container">([\s\S]*?)<\/div>/gi,
  ];

  for (const p of patterns) {
    if (p.global) {
      const parts = [...html.matchAll(p)].map((m) => m[1]);
      if (parts.join("").replace(/<[^>]+>/g, "").trim().length > 200) {
        body = parts.join("\n");
        break;
      }
    } else {
      const m = html.match(p);
      if (m?.[1] && m[1].replace(/<[^>]+>/g, "").trim().length > 200) {
        body = m[1];
        break;
      }
    }
  }

  if (!body) {
    const m = html.match(/<article[\s\S]*?>([\s\S]*?)<\/article>/i);
    body = m?.[1] || "";
  }

  // Drop scripts/styles
  body = body
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  // Rewrite TripMate absolute blog URLs to root-slug structure
  body = body.replace(
    /https?:\/\/(?:www\.)?tripmatetravels\.in\/([^"'\\\s>#]+)\/?/gi,
    (_full, pathPart) => {
      const clean = String(pathPart).replace(/\/+$/, "");
      if (!clean || clean === "blog") return "/blog";
      if (
        [
          "about-us",
          "about",
          "services",
          "contact-us",
          "contact",
          "terms-and-conditions",
          "privacy-and-policy",
        ].includes(clean)
      ) {
        return `https://tripmatetravels.in/${clean}/`;
      }
      return `/${clean}`;
    },
  );

  // Keep only useful tags
  // Allow: p, h1-h6, strong, b, em, i, ul, ol, li, a, br, span
  return body.trim();
}

const results = {};
for (const slug of slugs) {
  const url = `https://tripmatetravels.in/${slug}/`;
  console.log("Fetching", url);
  const html = await fetchText(url);
  const contentHtml = cleanHtml(html);
  fs.writeFileSync(path.join(outDir, `${slug}.html`), contentHtml);
  results[slug] = {
    length: contentHtml.length,
    preview: contentHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120),
    hasStrong: /<strong|<b\b/i.test(contentHtml),
    hasList: /<[ou]l\b/i.test(contentHtml),
    hasLink: /<a\b/i.test(contentHtml),
  };
  console.log(slug, results[slug]);
}

fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(results, null, 2));
console.log("Done", outDir);
