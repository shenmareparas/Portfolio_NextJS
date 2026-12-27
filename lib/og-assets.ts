import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface OgFontEntry {
  name: string;
  data: ArrayBuffer;
  style: "normal";
  weight: 400 | 500 | 700;
}

const FONT_DIR = join(process.cwd(), "assets", "fonts");
const LOGO_DIR = join(process.cwd(), "assets", "og", "logos");
const PORTRAIT_PATH = join(process.cwd(), "public", "paras-portrait.png");

let cachedFonts: OgFontEntry[] | null = null;
let cachedPortrait: string | null = null;
const cachedLogos = new Map<string, string>();

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  const copy = new Uint8Array(buffer.byteLength);
  copy.set(buffer);
  return copy.buffer;
}

export async function getOgFonts(): Promise<OgFontEntry[]> {
  if (cachedFonts) return cachedFonts;

  const [regular, medium, bold] = await Promise.all([
    readFile(join(FONT_DIR, "inter-latin-400.woff")),
    readFile(join(FONT_DIR, "inter-latin-500.woff")),
    readFile(join(FONT_DIR, "inter-latin-700.woff")),
  ]);

  cachedFonts = [
    {
      name: "Inter",
      data: toArrayBuffer(regular),
      style: "normal",
      weight: 400,
    },
    {
      name: "Inter",
      data: toArrayBuffer(medium),
      style: "normal",
      weight: 500,
    },
    { name: "Inter", data: toArrayBuffer(bold), style: "normal", weight: 700 },
  ];

  return cachedFonts;
}

export async function getPortraitDataUrl(): Promise<string> {
  if (cachedPortrait) return cachedPortrait;

  const buffer = await readFile(PORTRAIT_PATH);
  cachedPortrait = `data:image/png;base64,${buffer.toString("base64")}`;
  return cachedPortrait;
}

export async function getProjectLogoDataUrl(
  slug: string,
): Promise<string | null> {
  const existing = cachedLogos.get(slug);
  if (existing) return existing;

  try {
    const buffer = await readFile(join(LOGO_DIR, `${slug}.png`));
    const dataUrl = `data:image/png;base64,${buffer.toString("base64")}`;
    cachedLogos.set(slug, dataUrl);
    return dataUrl;
  } catch {
    return null;
  }
}
