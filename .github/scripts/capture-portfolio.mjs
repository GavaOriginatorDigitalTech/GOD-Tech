import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const projects = [
  ["mfanageza", "https://gavaoriginatordigitaltech.github.io/Mfanageza-Trading-and-Projects/"],
  ["lovey", "https://gavaoriginatordigitaltech.github.io/Lovey-The-Photographer/"],
  ["teboho-sneaker-cleaning", "https://gavaoriginatordigitaltech.github.io/TSC/"],
  ["mfanageza-candidate-application", "https://gavaoriginatordigitaltech.github.io/Mfanageza-Trading-Projects-CRM-Solution/"],
  ["kasiplate", "https://gavaoriginatordigitaltech.github.io/Order-App/"],
  ["mzansi-pages", "https://gavaoriginatordigitaltech.github.io/Mzansi-Pages/"]
];

await mkdir("assets/portfolio", { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
for (const [slug, url] of projects) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 980 },
    deviceScaleFactor: 1
  });
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    const status = response?.status() ?? 0;
    if (!response || status >= 400) {
      throw new Error(`Project returned HTTP ${status || "no response"}; refusing to save an error page as a portfolio screenshot.`);
    }
    await page.waitForTimeout(4500);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `assets/portfolio/${slug}.png`,
      fullPage: false,
      animations: "disabled"
    });
    results.push({ slug, url, status, title: await page.title() });
  } catch (error) {
    console.error(`Screenshot failed for ${slug}: ${error.message}`);
    results.push({ slug, url, error: error.message });
  } finally {
    await page.close();
  }
}
await browser.close();
console.log(JSON.stringify(results, null, 2));
if (results.some(result => result.error)) {
  console.error("One or more real project screenshots could not be captured. No placeholder images were created.");
  process.exitCode = 1;
}
