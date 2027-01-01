import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath:
    "/opt/pw-browsers/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "load" });
await page.evaluate(async () => {
  await document.fonts.ready;
});
const metrics = await page.evaluate(() => {
  const h1 = document.querySelector("h1").getBoundingClientRect();
  const tag = document.querySelector(".tag").getBoundingClientRect();
  return {
    h1: { x: Math.round(h1.x), y: Math.round(h1.y), w: Math.round(h1.width), h: Math.round(h1.height) },
    tag: { x: Math.round(tag.x), y: Math.round(tag.y), w: Math.round(tag.width), h: Math.round(tag.height) },
    text: document.querySelector("h1").textContent,
    tagText: document.querySelector(".tag").textContent,
  };
});
console.log(JSON.stringify(metrics, null, 2));
await page.screenshot({ path: "/workspace/.grok/og-raw.png", type: "png" });
await browser.close();
