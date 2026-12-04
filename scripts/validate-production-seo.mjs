import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, relative } from "node:path";

const projectRoot = new URL("../", import.meta.url);
const authoredRoots = ["app", "lib", "public"];
const textExtensions = new Set([".css", ".html", ".js", ".json", ".jsx", ".mjs", ".svg", ".ts", ".tsx", ".txt", ".xml"]);
const forbiddenOrigins = ["chat" + "gpt.site", "local" + "host"];
const failures = [];
const officialOrigin = "https://www.leolindo.online";

if (process.env.NEXT_PUBLIC_SITE_URL && process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "") !== officialOrigin) {
  failures.push(`NEXT_PUBLIC_SITE_URL must be ${officialOrigin} for a production build.`);
}

function scan(directory) {
  const absoluteDirectory = new URL(`${directory}/`, projectRoot);

  for (const entry of readdirSync(absoluteDirectory, { withFileTypes: true })) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      scan(path);
      continue;
    }

    if (!textExtensions.has(extname(entry.name))) continue;

    const contents = readFileSync(new URL(path, projectRoot), "utf8").toLowerCase();
    for (const forbiddenOrigin of forbiddenOrigins) {
      if (contents.includes(forbiddenOrigin)) failures.push(`${path} contains forbidden production origin: ${forbiddenOrigin}`);
    }
  }
}

for (const directory of authoredRoots) scan(directory);

const socialImagePath = new URL("public/assets/leolindo-social-preview.png", projectRoot);
if (!existsSync(socialImagePath)) {
  failures.push("The social preview image is missing.");
} else {
  const image = readFileSync(socialImagePath);
  const pngSignature = "89504e470d0a1a0a";

  if (image.subarray(0, 8).toString("hex") !== pngSignature) {
    failures.push("The social preview asset is not a valid PNG.");
  } else {
    const width = image.readUInt32BE(16);
    const height = image.readUInt32BE(20);
    if (width !== 1200 || height !== 630) failures.push(`The social preview must be 1200x630; received ${width}x${height}.`);
  }
}

if (failures.length) {
  console.error("Production SEO validation failed:\n");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Production SEO validation passed for ${authoredRoots.map((root) => relative(".", root)).join(", ")}.`);
