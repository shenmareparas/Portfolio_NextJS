import { join } from "node:path";
import sharp from "sharp";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const png = await sharp(join(process.cwd(), "public", "apple-icon.webp"))
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": contentType },
  });
}
