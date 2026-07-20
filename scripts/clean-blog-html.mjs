import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, "../content/blogs.ts");
let s = fs.readFileSync(file, "utf8");

s = s.replace(/<p><i><\/i>[^<]*Olam solutions[^<]*<\/p>/gi, "");
s = s.replace(/https:\/\/tripmatetravels\.in\/services\/?/g, "/services");
s = s.replace(/href="https:\/\/tripmatetravels\.in\/?"/g, 'href="/"');
s = s.replace(/\n{3,}/g, "\n\n");

fs.writeFileSync(file, s);
console.log("Cleaned blogs.ts");
