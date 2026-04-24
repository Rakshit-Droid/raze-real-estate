import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:3000";
const OUT_DIR = path.resolve("./.shots/tablet");
fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES = [
  { name: "home",       path: "/" },
  { name: "properties", path: "/properties" },
  { name: "prop-fold",  path: "/properties/fold-penthouse" },
  { name: "about",      path: "/about" },
  { name: "services",   path: "/services" },
  { name: "agents",     path: "/agents" },
  { name: "journal",    path: "/journal" },
  { name: "contact",    path: "/contact" },
  { name: "valuation",  path: "/tools/valuation" },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
    defaultViewport: null,
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 820, height: 1180, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

  for (const r of ROUTES) {
    try {
      await page.goto(BASE + r.path, { waitUntil: "networkidle0", timeout: 45000 });
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        document.querySelectorAll('[style*="opacity:0"], [style*="opacity: 0"]').forEach((el) => {
          el.style.opacity = ""; el.style.transform = ""; el.style.filter = "";
        });
        document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
        const total = document.body.scrollHeight;
        for (let i = 0; i <= total; i += window.innerHeight * 0.5) {
          window.scrollTo(0, i);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 600));
      });
      await page.screenshot({ path: path.join(OUT_DIR, `${r.name}.png`), fullPage: true, type: "png" });
      console.log(`  ${r.name}`);
    } catch (e) {
      console.error(`  ${r.name} FAILED ${e.message}`);
    }
  }
  await browser.close();
})();
