// Mobile section captures at 390 width
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:3000";
const OUT_DIR = path.resolve("./.shots/mobile-sections");
fs.mkdirSync(OUT_DIR, { recursive: true });

const TASKS = [
  { name: "home-hero",    path: "/",                                scrollY: 0 },
  { name: "home-mid",     path: "/",                                scrollY: 1500 },
  { name: "props-top",    path: "/properties",                      scrollY: 0 },
  { name: "prop-fold",    path: "/properties/fold-penthouse",       scrollY: 0 },
  { name: "prop-fold-gal",path: "/properties/fold-penthouse",       scrollY: 600 },
  { name: "about",        path: "/about",                           scrollY: 0 },
  { name: "services",     path: "/services",                        scrollY: 0 },
  { name: "agents",       path: "/agents",                          scrollY: 0 },
  { name: "journal",      path: "/journal",                         scrollY: 0 },
  { name: "contact",      path: "/contact",                         scrollY: 0 },
  { name: "valuation",    path: "/tools/valuation",                 scrollY: 0 },
  { name: "valuation-mid",path: "/tools/valuation",                 scrollY: 700 },
  { name: "mortgage",     path: "/tools/mortgage",                  scrollY: 0 },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
    defaultViewport: null,
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

  for (const t of TASKS) {
    try {
      await page.goto(BASE + t.path, { waitUntil: "networkidle0", timeout: 45000 });
      await page.evaluate(async (y) => {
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
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 700));
      }, t.scrollY);
      await page.screenshot({ path: path.join(OUT_DIR, `${t.name}.png`), fullPage: false, type: "png" });
      console.log(`  ${t.name.padEnd(20)} (${String(t.scrollY).padStart(4)})`);
    } catch (e) {
      console.error(`  ${t.name}  FAILED  ${e.message}`);
    }
  }
  await browser.close();
})();
