// Capture specific viewport-sized sections (not full-page) for detail review
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = "http://localhost:3000";
const OUT_DIR = path.resolve("./.shots/sections");
fs.mkdirSync(OUT_DIR, { recursive: true });

const TASKS = [
  { name: "home-hero",      path: "/",                                 scrollY: 0 },
  { name: "home-marquee",   path: "/",                                 scrollY: 800 },
  { name: "home-featured",  path: "/",                                 scrollY: 1200 },
  { name: "home-philosophy",path: "/",                                 scrollY: 2200 },
  { name: "home-services",  path: "/",                                 scrollY: 3100 },
  { name: "home-agents",    path: "/",                                 scrollY: 4000 },
  { name: "home-journal",   path: "/",                                 scrollY: 4900 },
  { name: "home-contact",   path: "/",                                 scrollY: 5800 },
  { name: "home-footer",    path: "/",                                 scrollY: 6500 },
  { name: "props-top",      path: "/properties",                       scrollY: 0 },
  { name: "props-grid",     path: "/properties",                       scrollY: 600 },
  { name: "prop-fold-top",  path: "/properties/fold-penthouse",        scrollY: 0 },
  { name: "prop-fold-gal",  path: "/properties/fold-penthouse",        scrollY: 700 },
  { name: "prop-fold-spec", path: "/properties/fold-penthouse",        scrollY: 1400 },
  { name: "prop-fold-agent",path: "/properties/fold-penthouse",        scrollY: 2300 },
  { name: "about-top",      path: "/about",                            scrollY: 0 },
  { name: "about-stats",    path: "/about",                            scrollY: 1100 },
  { name: "about-doctrine", path: "/about",                            scrollY: 1800 },
  { name: "about-timeline", path: "/about",                            scrollY: 3000 },
  { name: "services-top",   path: "/services",                         scrollY: 0 },
  { name: "services-buy",   path: "/services",                         scrollY: 700 },
  { name: "services-sell",  path: "/services",                         scrollY: 1900 },
  { name: "agents-top",     path: "/agents",                           scrollY: 0 },
  { name: "agents-grid",    path: "/agents",                           scrollY: 500 },
  { name: "agent-anouk",    path: "/agents/anouk-vermeer",             scrollY: 0 },
  { name: "agent-anouk-bio",path: "/agents/anouk-vermeer",             scrollY: 600 },
  { name: "journal-top",    path: "/journal",                          scrollY: 0 },
  { name: "journal-grid",   path: "/journal",                          scrollY: 800 },
  { name: "journal-art",    path: "/journal/the-quietest-floor",       scrollY: 0 },
  { name: "journal-art-body",path:"/journal/the-quietest-floor",       scrollY: 800 },
  { name: "contact-top",    path: "/contact",                          scrollY: 0 },
  { name: "contact-form",   path: "/contact",                          scrollY: 600 },
  { name: "contact-offices",path: "/contact",                          scrollY: 1500 },
  { name: "valuation-top",  path: "/tools/valuation",                  scrollY: 0 },
  { name: "valuation-calc", path: "/tools/valuation",                  scrollY: 400 },
  { name: "mortgage-top",   path: "/tools/mortgage",                   scrollY: 0 },
  { name: "mortgage-calc",  path: "/tools/mortgage",                   scrollY: 400 },
  { name: "burj-top",       path: "/properties/burj-residence-04",     scrollY: 0 },
  { name: "burj-gallery",   path: "/properties/burj-residence-04",     scrollY: 700 },
  { name: "marrakech-top",  path: "/properties/marrakech-riad",        scrollY: 0 },
  { name: "marrakech-gal",  path: "/properties/marrakech-riad",        scrollY: 700 },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
    defaultViewport: null,
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

  for (const t of TASKS) {
    const url = BASE + t.path;
    try {
      await page.goto(url, { waitUntil: "networkidle0", timeout: 45000 });
      await page.evaluate(async (y) => {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        document.querySelectorAll('[style*="opacity:0"], [style*="opacity: 0"]').forEach((el) => {
          el.style.opacity = "";
          el.style.transform = "";
          el.style.filter = "";
        });
        const imgs = Array.from(document.images);
        await Promise.all(
          imgs.map((img) =>
            img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 4000); })
          )
        );
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 600));
      }, t.scrollY);
      const file = path.join(OUT_DIR, `${t.name}.png`);
      await page.screenshot({ path: file, fullPage: false, type: "png" });
      console.log(`  ${t.name.padEnd(28)} (${String(t.scrollY).padStart(4)})`);
    } catch (e) {
      console.error(`  ${t.name}  FAILED  ${e.message}`);
    }
  }
  await browser.close();
})();
