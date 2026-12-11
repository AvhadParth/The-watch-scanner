#!/usr/bin/env node
/**
 * Live-site scanner for www.thewatchscanner.com
 *
 * Crawls key templates (home, collection, product, sell, visit) at desktop
 * and mobile widths with Playwright, saves full-page screenshots and writes a
 * JSON report of computed brand tokens, navigation, and every product image
 * URL seen. Used as the baseline when comparing the redesign.
 *
 *   node scripts/scan-live-site.mjs [--out scan]
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = "https://www.thewatchscanner.com";
const OUT = process.argv.includes("--out")
  ? process.argv[process.argv.indexOf("--out") + 1]
  : "scan";

const PAGES = [
  { name: "home", url: "/" },
  { name: "collection-all", url: "/collections/shop-all" },
  { name: "collection-vault", url: "/collections/collector-s-vault" },
  { name: "product", url: "/products/audemars-piguet-royal-oak-41-15510or-oo-d002cr-02" },
  { name: "sell", url: "/pages/sell-your-watch" },
  { name: "visit", url: "/pages/visit-us" },
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 700;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 120);
        else resolve();
      };
      step();
    });
    window.scrollTo(0, 0);
  });
}

const browser = await chromium.launch();
const report = { scannedAt: new Date().toISOString(), base: BASE, pages: {} };
const allImages = new Set();
await mkdir(path.join(OUT, "screens"), { recursive: true });

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36",
  });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    try {
      await page.goto(BASE + p.url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(2500);
      await autoScroll(page);
      await page.waitForTimeout(800);
      const file = path.join(OUT, "screens", `${p.name}-${vp.name}.png`);
      await page.screenshot({ path: file, fullPage: true });

      const data = await page.evaluate(() => {
        const cs = (el) => (el ? getComputedStyle(el) : null);
        const body = cs(document.body);
        const h = cs(document.querySelector("h1, h2"));
        const imgs = [...document.querySelectorAll("img")]
          .map((i) => i.currentSrc || i.src)
          .filter((s) => /cdn\.shopify|cdn\/shop/.test(s));
        const nav = [...document.querySelectorAll("header a")]
          .map((a) => ({ text: a.textContent.trim().replace(/\s+/g, " "), href: a.getAttribute("href") }))
          .filter((a) => a.text);
        return {
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          bodyFont: body?.fontFamily,
          bodyColor: body?.color,
          bodyBg: body?.backgroundColor,
          headingFont: h?.fontFamily,
          logo: document.querySelector(".header__heading-logo")?.src,
          h1: [...document.querySelectorAll("h1")].map((x) => x.textContent.trim()),
          h2: [...document.querySelectorAll("h2")].map((x) => x.textContent.trim()).slice(0, 40),
          nav: nav.slice(0, 120),
          images: imgs,
          height: document.body.scrollHeight,
        };
      });
      data.images.forEach((s) => allImages.add(s.replace(/&width=\d+/, "")));
      report.pages[`${p.name}-${vp.name}`] = { ...data, images: data.images.length, screenshot: file };
      console.log(`✓ ${p.name} @ ${vp.name} — ${data.images.length} images, ${data.height}px`);
    } catch (err) {
      console.warn(`✗ ${p.name} @ ${vp.name}: ${err.message}`);
    }
  }
  await ctx.close();
}

await browser.close();
report.imageUrls = [...allImages];
await writeFile(path.join(OUT, "live-report.json"), JSON.stringify(report, null, 2));
console.log(`\nReport: ${path.join(OUT, "live-report.json")} (${allImages.size} unique images)`);
