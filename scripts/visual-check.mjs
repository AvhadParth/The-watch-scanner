#!/usr/bin/env node
/**
 * Visual QA: screenshots pages of the redesign at desktop (1440) and mobile (390),
 * collects console errors and checks for horizontal overflow.
 *
 *   node scripts/visual-check.mjs [baseUrl] [outDir] [paths...]
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const [base = "http://localhost:3100", out = "scan/redesign", ...paths] = process.argv.slice(2);
const PAGES = paths.length ? paths : ["/"];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844, isMobile: true, hasTouch: true },
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const results = [];
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    const errors = [];
    page.removeAllListeners("console");
    page.removeAllListeners("pageerror");
    page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 300)}`));
    const t0 = Date.now();
    await page.goto(base + p, { waitUntil: "networkidle", timeout: 120000 });
    const loadMs = Date.now() - t0;
    await page.waitForTimeout(2600);
    // Scroll through to trigger lazy images and observers.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(900);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const slug = p === "/" ? "home" : p.replace(/^\//, "").replace(/[/?=&]+/g, "_");
    const file = path.join(out, `${slug}-${vp.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    results.push({ page: p, viewport: vp.name, loadMs, overflow, errors, file });
    console.log(`${vp.name.padEnd(7)} ${p.padEnd(48)} ${loadMs}ms overflow=${overflow}px errors=${errors.length}`);
    errors.slice(0, 5).forEach((e) => console.log("   ✗", e));
  }
  await ctx.close();
}
await browser.close();
await writeFile(path.join(out, "report.json"), JSON.stringify(results, null, 2));
