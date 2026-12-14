// Lists the photos and signatures still missing from public/images/champions.
// Run with: npm run images
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import champions from "../src/data/champions.json" with { type: "json" };

const root = resolve(import.meta.dirname, "../public/images/champions");
const missing = Object.keys(champions).flatMap((id) =>
  ["photo.webp", "signature.webp"]
    .filter((file) => !existsSync(resolve(root, id, file)))
    .map((file) => `${id}/${file}`),
);

console.log(
  missing.length
    ? `Missing ${missing.length} images:\n${missing.join("\n")}`
    : "Every champion has a photo and a signature.",
);
