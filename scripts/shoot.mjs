// Screenshot pipeline using puppeteer-core + system Chrome
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:3000";
const OUT_DIR = path.resolve("./.shots");
fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES = [
  { name: "01-home", path: "/" },
  { name: "02-properties", path: "/properties" },
  { name: "03-property-fold", path: "/properties/fold-penthouse" },
  { name: "04-property-onda", path: "/properties/villa-onda" },
  { name: "05-about", path: "/about" },
  { name: "06-services", path: "/services" },
  { name: "07-agents", path: "/agents" },
  { name: "08-agent-anouk", path: "/agents/anouk-vermeer" },
  { name: "09-journal", path: "/journal" },
  { name: "10-journal-quietest", path: "/journal/the-quietest-floor" },
  { name: "11-contact", path: "/contact" },
  { name: "12-valuation", path: "/tools/valuation" },
  { name: "13-mortgage", path: "/tools/mortgage" },
];

const VIEWPORTS = [
  { tag: "desktop", width: 1440, height: 900 },
  { tag: "mobile", width: 390, height: 844 },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
    defaultViewport: null,
  });

  for (const vp of VIEWPORTS) {
    console.log(`\n=== ${vp.tag.toUpperCase()} (${vp.width}x${vp.height}) ===`);
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
    // Force reduced-motion so Reveal/StaggerGroup render content immediately (no opacity:0 gating)
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

    for (const route of ROUTES) {
      const url = BASE + route.path;
      try {
        await page.goto(url, { waitUntil: "networkidle0", timeout: 45000 });
        await page.evaluate(async () => {
          if (document.fonts && document.fonts.ready) await document.fonts.ready;
          // Strip motion's SSR initial inline styles
          document.querySelectorAll('[style*="opacity:0"], [style*="opacity: 0"]').forEach((el) => {
            el.style.opacity = "";
            el.style.transform = "";
            el.style.filter = "";
          });
          // Force every <img loading="lazy"> to eager so fullPage screenshot captures them
          document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
          // Scroll-walk the page to trigger IntersectionObserver lazy loads
          const total = document.body.scrollHeight;
          const step = window.innerHeight * 0.5;
          for (let y = 0; y <= total + window.innerHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          window.scrollTo(0, 0);
          // Now wait on every image
          const imgs = Array.from(document.images);
          await Promise.all(
            imgs.map((img) =>
              img.complete && img.naturalWidth > 0
                ? Promise.resolve()
                : new Promise((r) => { img.addEventListener("load", r); img.addEventListener("error", r); setTimeout(r, 5000); })
            )
          );
          await new Promise((r) => setTimeout(r, 600));
        });
        const file = path.join(OUT_DIR, `${vp.tag}-${route.name}.png`);
        await page.screenshot({ path: file, fullPage: true, type: "png" });
        const size = (fs.statSync(file).size / 1024).toFixed(0);
        console.log(`  ${route.path.padEnd(40)} → ${file.split(/[\\/]/).pop()}  ${size}KB`);
      } catch (err) {
        console.error(`  ${route.path}  FAILED  ${err.message}`);
      }
    }
    await page.close();
  }

  await browser.close();
  console.log("\nDone.");
})();
