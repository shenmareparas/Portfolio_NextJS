import { profile } from "@/data/profile";

export interface BadgeTextures {
  front: string;
  back: string;
  strap: string;
}

const CARD_W = 1024;
const CARD_H = 1440;
const PORTRAIT_SRC = "/paras-portrait.png";

let portraitPromise: Promise<HTMLImageElement | null> | null = null;

function loadPortrait(): Promise<HTMLImageElement | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!portraitPromise) {
    portraitPromise = new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = PORTRAIT_SRC;
    });
  }
  return portraitPromise;
}

function drawWatermarkMark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `800 ${size}px Inter, system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("PS", x, y);
  ctx.restore();
}

function drawFront(portrait: HTMLImageElement | null): string {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // Clean crisp white card background (matches reference)
  ctx.fillStyle = "#fafafa";
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Hole geometry in 1024x1440 space: left ≈ 399px, top ≈ 56px, center ≈ 83px, right ≈ 625px
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.font = "800 164px 'Futura', 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("PS", 199, 56);

  ctx.fillStyle = "#27272a";
  ctx.font =
    "500 38px 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText("@shenmareparas", CARD_W - 60, 85);

  // Large B&W cutout portrait rising from the bottom edge
  if (portrait && portrait.naturalWidth > 0) {
    const drawW = CARD_W * 1.04;
    const drawH = (portrait.naturalHeight / portrait.naturalWidth) * drawW;
    const drawX = (CARD_W - drawW) / 2;
    const drawY = CARD_H - drawH;
    ctx.drawImage(portrait, drawX, drawY, drawW, drawH);
  }

  return canvas.toDataURL("image/png");
}

function drawBack(): string {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // Clean crisp white card back (matches reference)
  ctx.fillStyle = "#fafafa";
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Large centered watermark monogram
  drawWatermarkMark(
    ctx,
    CARD_W / 2,
    CARD_H / 2 - 90,
    320,
    "rgba(0, 0, 0, 0.35)",
  );

  ctx.strokeStyle = "rgba(0, 0, 0, 0.14)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(CARD_W * 0.16, CARD_H - 258);
  ctx.lineTo(CARD_W * 0.84, CARD_H - 258);
  ctx.stroke();

  ctx.fillStyle = "#18181b";
  ctx.font =
    "600 46px 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(profile.phone, CARD_W / 2, CARD_H - 178);
  ctx.font =
    "500 42px 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";
  ctx.fillText(profile.email, CARD_W / 2, CARD_H - 106);

  return canvas.toDataURL("image/png");
}

function drawStrap(): string {
  const w = 620;
  const h = 160;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#111113";
  ctx.fillRect(0, 0, w, h);

  // Subtle corporate edge stitching lines
  ctx.fillStyle = "rgba(250, 250, 250, 0.16)";
  ctx.fillRect(0, 12, w, 2);
  ctx.fillRect(0, h - 14, w, 2);

  // Embossed / cut-out "Paras Shenmare" text (more frequent repeat)
  ctx.font = "800 46px Inter, system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.fillText("Paras Shenmare", w * 0.41 + 2, h / 2 + 5);
  ctx.fillStyle = "#fafafa";
  ctx.fillText("Paras Shenmare", w * 0.41, h / 2 + 2);

  // Nested concentric ring separator (#6) with subtle cut-out shadow
  const cx = w * 0.9;
  const cy = h / 2;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.6)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx + 2, cy + 3, 15, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(250, 250, 250, 0.55)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 15, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(250, 250, 250, 0.85)";
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL("image/png");
}

export async function createBadgeTextures(): Promise<BadgeTextures> {
  const portrait = await loadPortrait();
  return {
    front: drawFront(portrait),
    back: drawBack(),
    strap: drawStrap(),
  };
}
