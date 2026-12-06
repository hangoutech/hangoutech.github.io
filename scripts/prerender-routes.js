/*
 * Runs after `npm run build` (npm "postbuild").
 *
 * GitHub Pages only knows about real files, so a direct visit to /services used
 * to fall through to 404.html (HTTP 404) and redirect. Search engines saw a 404.
 *
 * This writes build/<route>.html for every route in the app. GitHub Pages serves
 * /services from services.html with HTTP 200, no redirect. Each copy gets that
 * page's own <title>, description, canonical and social tags, read from the same
 * source the React page uses, so the raw HTML is right before any JS runs.
 *
 * When you add a route in src/App.js, add it to ROUTES below (and sitemap.xml).
 * Journal posts (src/data/blog/posts/<slug>.js) are found automatically and
 * appended to build/sitemap.xml, so they need no entry anywhere. Journal pages
 * also get their full text and structured data in the HTML, and the build gets
 * an llms.txt (see journal-static.js). Every other page, home included, gets
 * the HTML React renders for it (see render-static.js).
 */
const fs = require("fs");
const path = require("path");
const { loadPosts, postHtml, blogIndexHtml, postSchema, blogSchema, jsonLd, llmsTxt } = require("./journal-static");
const { renderRoutes } = require("./render-static");

const ROOT = path.join(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const SITE = "https://hangoutech.com";

// route -> source file whose <Helmet> holds the page's title/description
const ROUTES = {
  "/services": "src/pages/Services/ServicesPage.js",
  "/products": "src/pages/Products/ProductsPage.js",
  "/industries": "src/pages/Industries/IndustriesHub.js",
  "/about": "src/pages/About/AboutPage.js",
  "/case-studies": "src/pages/CaseStudies/CaseStudiesPage.js",
  "/blog": "src/pages/Blog/BlogPage.js",
  "/tech-stack": "src/pages/TechStack/TechStackPage.js",
  "/careers": "src/pages/Careers/CareersPage.js",
  "/contact": "src/pages/Contact/ContactPage.js",
};

// industry pages are data-driven: meta lives in src/data/industries/<slug>.js
const INDUSTRY_DIR = "src/data/industries";
// journal posts: same flat `meta` block, one file per post
const POSTS_DIR = "src/data/blog/posts";

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const decodeJsString = (s) => s.replace(/\\(["'\\])/g, "$1");

const escapeAttr = (s) =>
  s.replace(/&(?!amp;|lt;|gt;|quot;|#\d+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function metaFromHelmet(src, file) {
  const title = src.match(/<title>([^<{]+)<\/title>/);
  const desc = src.match(/name="description"\s+content="([^"]+)"/);
  if (!title || !desc) throw new Error(`Could not read <title>/description from ${file}`);
  return { title: title[1].trim(), description: desc[1].replace(/\s+/g, " ").trim() };
}

function metaFromDataFile(src, file) {
  const block = src.match(/meta:\s*{([\s\S]*?)}/);
  const get = (key) => {
    const m = block && block[1].match(new RegExp(`${key}:\\s*(["'\`])((?:\\\\.|(?!\\1).)*)\\1`));
    return m && decodeJsString(m[2]);
  };
  const title = get("title");
  const description = get("description");
  if (!title || !description) throw new Error(`Could not read meta.title/description from ${file}`);
  return { title, description };
}

function replaceTag(html, re, replacement, label, route) {
  if (!re.test(html)) throw new Error(`index.html is missing ${label} (needed for ${route})`);
  return html.replace(re, replacement);
}

// extra: { body, head, ogType } — page HTML for #root, tags for <head>, og:type override.
function render(template, route, { title, description }, extra = {}) {
  const url = `${SITE}${route}`;
  const t = escapeAttr(title);
  const d = escapeAttr(description);
  let html = template;
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, "<title>", route);
  html = replaceTag(html, /(<meta name="description" content=")[^"]*(")/, `$1${d}$2`, "meta description", route);
  html = replaceTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, "canonical", route);
  html = replaceTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, "og:url", route);
  html = replaceTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`, "og:title", route);
  html = replaceTag(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`, "og:description", route);
  html = replaceTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`, "twitter:title", route);
  html = replaceTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`, "twitter:description", route);
  if (extra.ogType) html = replaceTag(html, /(<meta property="og:type" content=")[^"]*(")/, `$1${extra.ogType}$2`, "og:type", route);
  if (extra.head) html = replaceTag(html, /<\/head>/, `${extra.head}</head>`, "</head>", route);
  if (extra.body) html = replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${extra.body}</div>`, '<div id="root">', route);
  return html;
}

function write(route, html) {
  const out = path.join(BUILD, `${route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  return path.relative(BUILD, out);
}

function addToSitemap(posts) {
  const file = path.join(BUILD, "sitemap.xml");
  const xml = fs.readFileSync(file, "utf8");
  const entries = posts
    .filter((p) => !xml.includes(`<loc>${p.url}</loc>`))
    .map((p) => `  <url>\n    <loc>${p.url}</loc>\n    <lastmod>${p.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`)
    .join("");
  fs.writeFileSync(file, xml.replace("</urlset>", `${entries}</urlset>`));
  console.log(`prerender: added ${posts.length} journal posts to build/sitemap.xml`);
}

async function main() {
  const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
  const pages = [];

  const posts = loadPosts(ROOT, POSTS_DIR);
  const journal = { body: blogIndexHtml(posts), head: jsonLd(blogSchema(posts)) };

  for (const [route, file] of Object.entries(ROUTES)) {
    pages.push([route, metaFromHelmet(read(file), file), route === "/blog" ? journal : {}]);
  }
  const industries = [];
  for (const f of fs.readdirSync(path.join(ROOT, INDUSTRY_DIR)).filter((n) => n.endsWith(".js"))) {
    const rel = `${INDUSTRY_DIR}/${f}`;
    const meta = metaFromDataFile(read(rel), rel);
    const key = f.replace(/\.js$/, "");
    pages.push([`/industries/${key}`, meta]);
    industries.push({ key, description: meta.description });
  }

  for (const post of posts) {
    pages.push([
      post.route,
      metaFromDataFile(read(`${POSTS_DIR}/${post.slug}.js`), post.slug),
      {
        body: postHtml(post),
        head: `<meta property="article:published_time" content="${post.date}" />${jsonLd(postSchema(post))}`,
        ogType: "article",
      },
    ]);
  }
  addToSitemap(posts);
  fs.writeFileSync(path.join(BUILD, "llms.txt"), llmsTxt(posts, industries));
  console.log("prerender: wrote build/llms.txt");

  // Non-journal pages: render the app itself and keep what lands in #root.
  const appRoutes = ["/", ...pages.filter(([route, , extra]) => !(extra && extra.body)).map(([route]) => route)];
  const rendered = await renderRoutes(BUILD, template, appRoutes);
  console.log(`prerender: rendered ${appRoutes.length} app pages for static HTML`);

  for (const [route, meta, extra = {}] of pages) {
    const html = render(template, route, meta, extra.body ? extra : { ...extra, body: rendered[route].html, head: rendered[route].head });
    console.log(`prerender: ${route} -> build/${write(route, html)}`);
    // /blogs is a common typo: serve the journal there with HTTP 200 (canonical stays /blog);
    // the app then redirects to /blog.
    if (route === "/blog") console.log(`prerender: /blogs -> build/${write("/blogs", html)}`);
    // A route that is also a folder (/industries + /industries/<slug>): if the host
    // prefers the folder and redirects to /industries/, serve the same page there too.
    if (pages.some(([other]) => other.startsWith(`${route}/`))) {
      console.log(`prerender: ${route}/ -> build/${write(`${route}/index`, html)}`);
    }
  }

  // Home last: every other page above was built from the untouched index.html.
  fs.writeFileSync(path.join(BUILD, "index.html"), template.replace('<div id="root"></div>', `<div id="root">${rendered["/"].html}</div>`).replace("</head>", `${rendered["/"].head}</head>`));
  console.log("prerender: / -> build/index.html");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
