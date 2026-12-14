// Turns the source images in public/images/champions/<id>/ into the files the card uses:
//   source.(jpg|jpeg|png|webp)            -> photo.webp      (background removed, 900×1200)
//   signature-source.(svg|png|jpg|jpeg)   -> signature.webp  (ink kept, paper made transparent)
// Run with: npm run cutout            (every champion)
//           npm run cutout -- carlsen  (only the ids given)
// The background model ships inside @imgly/background-removal-node, so nothing is downloaded.
import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";
import { removeBackground } from "@imgly/background-removal-node";
import champions from "../src/data/champions.json" with { type: "json" };

const root = resolve(import.meta.dirname, "../public/images/champions");
const W = 900;
const H = 1200;

const find = (dir, base, exts) =>
  exts.map((ext) => resolve(dir, `${base}.${ext}`)).find(existsSync);

// Person cut-out, trimmed to its edges and stood at the bottom centre of a 3:4 canvas,
// so the head sits in the upper part of the gold frame like the example cards.
const cutPhoto = async (src, out) => {
  const input = await sharp(src).rotate().png().toBuffer();
  const blob = await removeBackground(
    new Blob([input], { type: "image/png" }),
    {
      output: { format: "image/png", quality: 1 },
    },
  );
  const person = await sharp(Buffer.from(await blob.arrayBuffer()))
    .trim({ threshold: 1 })
    .toBuffer();
  const fitted = await sharp(person)
    .resize({ width: W, height: Math.round(H * 0.94), fit: "inside" })
    .toBuffer({ resolveWithObject: true });

  await sharp({
    create: {
      width: W,
      height: H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: fitted.data,
        left: Math.round((W - fitted.info.width) / 2),
        top: H - fitted.info.height,
      },
    ])
    .webp({ quality: 85 })
    .toFile(out);
};

// Dark ink on light paper: alpha comes from how dark each pixel is, colour is flat black.
// The card's signature-ink filter then turns it cream with a soft shadow.
const cutSignature = async (src, out) => {
  const gray = sharp(src, { density: 300 })
    .flatten({ background: "#ffffff" })
    .greyscale()
    .resize({ width: 1200, withoutEnlargement: true });
  const { data, info } = await gray.raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const ink = 255 - data[i];
    rgba[i * 4 + 3] =
      ink < 40 ? 0 : Math.min(255, Math.round((ink - 40) * 1.6));
  }
  await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 1 })
    .webp({ lossless: true })
    .toFile(out);
};

const ids = process.argv.slice(2).length
  ? process.argv.slice(2)
  : Object.keys(champions);
for (const id of ids) {
  const dir = resolve(root, id);
  if (!existsSync(dir)) continue;
  const photo = find(dir, "source", ["jpg", "jpeg", "png", "webp"]);
  const sign = find(dir, "signature-source", ["svg", "png", "jpg", "jpeg"]);
  if (photo) {
    await cutPhoto(photo, resolve(dir, "photo.webp"));
    console.log(`${id}: photo.webp`);
  }
  if (sign) {
    await cutSignature(sign, resolve(dir, "signature.webp"));
    console.log(`${id}: signature.webp`);
  }
}
console.log(
  `Done. Sources found in ${readdirSync(root).filter((d) => !d.startsWith(".")).length} folders.`,
);
