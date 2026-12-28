import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";

function extractZIndex(source: string, pattern: RegExp): number {
  const match = source.match(pattern);
  assert.ok(match, `missing z-index matching ${pattern}`);
  return Number.parseInt(match[1], 10);
}

describe("about ID card layering", () => {
  const aboutPage = readFileSync("app/about/page.tsx", "utf8");
  const aboutLanyard = readFileSync(
    "components/about/about-lanyard.tsx",
    "utf8",
  );
  const lanyardCss = readFileSync("components/ui/lanyard.css", "utf8");

  test("ID card container sits strictly above the about page text layer on mobile and desktop", () => {
    const mobileCardZ = extractZIndex(
      aboutLanyard,
      /className="[^"]*\bz-(\d+)\b[^"]*"\s+role="img"/,
    );
    const desktopCardZ = extractZIndex(
      aboutLanyard,
      /className="[^"]*\blg:z-(\d+)\b[^"]*"\s+role="img"/,
    );
    const textZ = extractZIndex(
      aboutPage,
      /className="relative\s+z-(\d+)\s+container\s+mx-auto\s+px-4\s+pointer-events-none"/,
    );

    assert.ok(
      mobileCardZ > textZ,
      `expected mobile ID card z-${mobileCardZ} > text z-${textZ}`,
    );
    assert.ok(
      desktopCardZ > textZ,
      `expected desktop ID card lg:z-${desktopCardZ} > text z-${textZ}`,
    );
  });

  test("lanyard hint stays below the ID card layer and canvas passes pointer events through", () => {
    const desktopCardZ = extractZIndex(
      aboutLanyard,
      /className="[^"]*\blg:z-(\d+)\b[^"]*"\s+role="img"/,
    );
    const hintZ = extractZIndex(
      aboutLanyard,
      /<p\s+aria-hidden="true"\s+className="pointer-events-none\s+absolute\s+z-(\d+)/,
    );
    assert.ok(
      hintZ < desktopCardZ,
      `expected hint z-${hintZ} < z-${desktopCardZ}`,
    );
    assert.match(lanyardCss, /\.lanyard\s*\{[^}]*pointer-events:\s*none;/);
    assert.match(
      lanyardCss,
      /\.lanyard-canvas\s*\{[^}]*pointer-events:\s*none;/,
    );
  });
});
