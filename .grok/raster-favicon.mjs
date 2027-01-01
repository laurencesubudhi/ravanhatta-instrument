import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath:
    "/opt/pw-browsers/chromium_headless_shell-1259/chrome-headless-shell-linux64/chrome-headless-shell",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 64, height: 64 },
  deviceScaleFactor: 1,
});
await page.setContent(`<!DOCTYPE html><html><body style="margin:0;background:#fff">
<img src="file:///workspace/public/favicon.svg" width="64" height="64">
<img src="file:///workspace/public/favicon.svg" width="16" height="16" style="position:absolute;left:0;top:0;image-rendering:auto">
</body></html>`);
await page.screenshot({ path: "/workspace/.grok/favicon-64.png" });
await page.setViewportSize({ width: 16, height: 16 });
await page.setContent(`<!DOCTYPE html><html><body style="margin:0">
<img src="file:///workspace/public/favicon.svg" width="16" height="16">
</body></html>`);
await page.screenshot({ path: "/workspace/.grok/favicon-16.png" });
await browser.close();
