import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Steam's gamepad navigation only understands these layouts. Anything else ("horizontal",
// "vertical", …) is logged as "Unhandled flow-children" and treated as NONE: the D-pad then
// cannot leave a group and focus falls through to Steam's own UI.
const VALID = new Set(["row", "row-reverse", "column", "column-reverse", "grid", "geometric"]);

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? sources(p) : /\.tsx?$/.test(name) ? [p] : [];
  });
}

describe("flow-children", () => {
  it("only uses layouts Steam understands", () => {
    const bad: string[] = [];
    for (const file of sources(join(__dirname, "../../src"))) {
      const text = readFileSync(file, "utf8");
      for (const m of text.matchAll(/["']?flow-children["']?\s*[=:]\s*["']([^"']+)["']/g)) {
        if (!VALID.has(m[1])) bad.push(`${file}: ${m[1]}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("cross-window DOM checks", () => {
  // The plugin runs in SharedJSContext; the page's elements belong to the Big Picture window,
  // so `instanceof Element/HTMLElement` is always false and silently disables the logic.
  it("never uses instanceof against DOM classes", () => {
    const bad: string[] = [];
    for (const file of sources(join(__dirname, "../../src"))) {
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((l, i) => {
        if (/instanceof\s+(Element|HTMLElement|Node|HTMLDivElement)\b/.test(l) && !/^\s*(\*|\/\/)/.test(l)) bad.push(`${file}:${i + 1}`);
      });
    }
    expect(bad).toEqual([]);
  });
});
