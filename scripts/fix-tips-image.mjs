import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const liveDir = path.join(__dirname, "../.tmp-live");
const imgDir = path.join(__dirname, "../public/images/blog");
const html = fs.readFileSync(
  path.join(liveDir, "tips-for-booking-reliable-taxi-services-in-mohali.html"),
  "utf8",
);

const imgs = [
  ...new Set(
    [...html.matchAll(/https:\/\/tripmatetravels\.in\/wp-content\/uploads\/[^"'\\\s]+/g)].map(
      (m) => m[0].replace(/&amp;/g, "&"),
    ),
  ),
].filter((u) => !/\.css|logo|icon|favicon|svg/i.test(u));

console.log("Candidates:\n" + imgs.join("\n"));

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
        res.on("end", () => resolve({ buf: Buffer.concat(chunks), type: res.headers["content-type"] }));
      })
      .on("error", reject);
  });
}

// Also check homepage / blog page 2
const blogHtml = fs.readFileSync(path.join(liveDir, "blog.html"), "utf8");
const tipMatch = blogHtml.match(
  /tips-for-booking-reliable-taxi-services-in-mohali[\s\S]{0,800}?uploads\/[^"']+|uploads\/[^"']+[\s\S]{0,800}?tips-for-booking-reliable-taxi-services-in-mohali/,
);
console.log("blog mention", !!tipMatch);

let url = imgs.find((u) => /\.(jpe?g|png|webp)/i.test(u));
if (!url) {
  // try known pattern from similar posts / yoast json
  const yoast = html.match(/"image"\s*:\s*\{[^}]*"url"\s*:\s*"([^"]+)"/);
  if (yoast) url = yoast[1].replace(/\\\//g, "/");
}
const ld = html.match(/"image"\s*:\s*\[\s*"([^"]+)"/) || html.match(/"thumbnailUrl"\s*:\s*"([^"]+)"/);
if (!url && ld) url = ld[1].replace(/\\\//g, "/");

console.log("Chosen", url);
if (url) {
  const ext = path.extname(new URL(url).pathname) || ".jpg";
  const dest = path.join(imgDir, `tips-for-booking-reliable-taxi-services-in-mohali${ext}`);
  // remove bad css file
  const bad = path.join(imgDir, "tips-for-booking-reliable-taxi-services-in-mohali.css");
  if (fs.existsSync(bad)) fs.unlinkSync(bad);
  const { buf, type } = await fetchBuffer(url);
  console.log("downloaded", type, buf.length);
  fs.writeFileSync(dest, buf);
}
