/**
 * Build the artifact copy of the mockup.
 *
 * design/mockup.html references its plates as root-absolute paths ("/scene-night.webp")
 * and stays lean that way — inlining them in the repo source took it from 67 KB to 707 KB.
 * A published Artifact cannot do that: its CSP blocks external hosts and there is no
 * public/ to serve from, so every image has to travel inside the file.
 *
 * This produces that second form. The repo source is never modified.
 *
 *   node design/build-artifact.mjs [outfile]
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "design", "mockup.html");
const out = process.argv[2] || join(root, "design", "mockup.artifact.html");

let html = readFileSync(src, "utf8");
const before = Buffer.byteLength(html);

const MIME = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml" };
const seen = new Map();
let missing = 0;

/* Matches both  src="/kavach-site.webp"  and  FIELD.src = "/crop-field.webp";  */
html = html.replace(/"\/([A-Za-z0-9._-]+)\.(webp|png|jpe?g|svg)"/g, (whole, name, ext) => {
  const file = join(root, "public", `${name}.${ext}`);
  if (!existsSync(file)) {
    console.error(`  MISSING  public/${name}.${ext}`);
    missing++;
    return whole;
  }
  const key = `${name}.${ext}`;
  if (!seen.has(key)) {
    const b64 = readFileSync(file).toString("base64");
    seen.set(key, `"data:${MIME[ext.toLowerCase()]};base64,${b64}"`);
    console.log(`  inlined  public/${key}`);
  }
  return seen.get(key);
});

writeFileSync(out, html);

const after = Buffer.byteLength(html);
const mb = (n) => (n / 1048576).toFixed(2) + " MB";
console.log(`\n${seen.size} image(s) inlined — ${mb(before)} -> ${mb(after)}`);
console.log(`wrote ${out}`);

if (missing) {
  console.error(`\n${missing} reference(s) had no file in public/ — the artifact would show broken images.`);
  process.exit(1);
}
