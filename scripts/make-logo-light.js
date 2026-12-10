/**
 * Writes the dark-theme wordmark: public/images/logo-white.webp
 *
 * logo-blue.webp is flat RGB with a #FDFDFD plate baked in - no alpha channel -
 * so on the dark theme the logo would arrive as a white rectangle. That is why
 * the header, mobile menu and footer used to park a white card behind it. This
 * knocks the plate out to transparency and paints the ink white, so the logo can
 * sit directly on a near-black surface.
 *
 * Alpha is ink coverage: luminance runs from the plate level (transparent) down
 * to the darkest ink (fully opaque), then a 0.8 curve lifts the mid-tones so the
 * grey CREATIONS line and the strapline keep their weight in white.
 *
 * Run after replacing the logo:  npm run logo-light
 */
import sharp from "sharp";
import { join, relative, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC = join(__dirname, "../public/images/logo-blue.webp");
const OUT = join(__dirname, "../public/images/logo-white.webp");

const PLATE_LUMA = 250; // at or above this the pixel is plate, not ink
const INK_LUMA = 60; // the darkest ink becomes fully opaque
const CURVE = 0.8;

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });

const out = Buffer.alloc(info.width * info.height * 4);
const span = PLATE_LUMA - INK_LUMA;

for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
  const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  const coverage = Math.min(Math.max((PLATE_LUMA - luma) / span, 0), 1);
  out[o] = 255;
  out[o + 1] = 255;
  out[o + 2] = 255;
  out[o + 3] = Math.round(255 * coverage ** CURVE);
}

await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .webp({ quality: 92, alphaQuality: 100, effort: 6 })
  .toFile(OUT);

console.log(`Wrote ${relative(join(__dirname, ".."), OUT)} (${info.width}x${info.height})`);
