/*
 * Renders app pages in jsdom at build time and returns what React put in
 * #root, so the static HTML of non-journal pages carries their real text for
 * crawlers that don't run JavaScript, plus any JSON-LD the page adds through
 * Helmet. Used by prerender-routes.js.
 *
 * jsdom has no layout, scrolling or canvas, so the few browser APIs the app
 * touches are stubbed. Scroll-reveal animations never fire here, so their
 * starting styles (opacity 0, offsets) are stripped before the HTML is saved.
 */
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const SITE = "https://hangoutech.com";
const SETTLE_MS = 1200;

function stub(w) {
  w.matchMedia = () => ({ matches: true, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
  w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  w.scrollTo = () => {};
  w.HTMLCanvasElement.prototype.getContext = () => ({ measureText: (t) => ({ width: t.length * 10 }), font: "" });
  w.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  w.SVGElement.prototype.getTotalLength = () => 100;
}

function cleanAnimationStyles(root) {
  for (const el of root.querySelectorAll("[style]")) {
    for (const prop of ["opacity", "transform", "visibility", "will-change", "clip-path", "filter"]) el.style.removeProperty(prop);
    if (!el.getAttribute("style").trim()) el.removeAttribute("style");
  }
}

function renderRoute(template, js, route) {
  return new Promise((resolve, reject) => {
    const errors = [];
    const virtualConsole = new VirtualConsole();
    virtualConsole.on("jsdomError", (e) => {
      if (!/Not implemented/.test(e.message)) errors.push(e.message);
    });
    const dom = new JSDOM(template.replace(/<script[^>]*src="[^"]*\/static\/js\/[^"]*"[^>]*><\/script>/g, ""), {
      url: `${SITE}${route}`,
      runScripts: "outside-only",
      pretendToBeVisual: true,
      virtualConsole,
    });
    const w = dom.window;
    stub(w);
    try {
      w.eval(js);
    } catch (e) {
      w.close();
      reject(new Error(`render ${route}: ${e.message}`));
      return;
    }
    setTimeout(() => {
      const root = w.document.getElementById("root");
      const ok = root && root.querySelector("h1");
      if (!ok) {
        w.close();
        reject(new Error(`render ${route}: no <h1> rendered${errors.length ? ` (${errors[0]})` : ""}`));
        return;
      }
      cleanAnimationStyles(root);
      // Structured data a page adds through Helmet (e.g. FAQPage on industry pages).
      const head = [...w.document.head.querySelectorAll('script[type="application/ld+json"][data-rh]')]
        .map((el) => `<script type="application/ld+json">${el.textContent.replace(/</g, "\\u003c")}</script>`)
        .join("");
      const html = root.innerHTML;
      w.close();
      resolve({ html, head });
    }, SETTLE_MS);
  });
}

async function renderRoutes(buildDir, template, routes) {
  const main = template.match(/src="(\/static\/js\/main\.[^"]+\.js)"/);
  if (!main) throw new Error("index.html has no main bundle script");
  const js = fs.readFileSync(path.join(buildDir, main[1]), "utf8");
  const out = {};
  for (const route of routes) out[route] = await renderRoute(template, js, route);
  return out;
}

module.exports = { renderRoutes };
