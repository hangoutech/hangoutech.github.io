/*
 * Static HTML, structured data and llms.txt for the journal, used by
 * prerender-routes.js.
 *
 * The React app fills <div id="root"> in the browser, but most AI crawlers (and
 * Google's first pass) read the raw HTML without running JavaScript. So each
 * journal page ships its full text inside #root, using the same class names as
 * the React page so it looks right before JS loads. React replaces it on mount.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { parseMarkdown, inlineTokens, slugify, splitPairs, splitRows } = require("../src/components/markdown");

const SITE = "https://hangoutech.com";

// Same names as INDUSTRIES in src/data/site.js (that file imports images, so node can't load it).
const INDUSTRY = {
  healthcare: "Healthcare",
  edtech: "EdTech",
  logistics: "Logistics",
  "retail-d2c": "Retail & D2C",
  agriculture: "Agriculture",
};
const SERIES = { "clinic-queue": "Clinic Queue" };

// Same buttons as ctaFor() in src/data/blog/index.js.
const CTA = {
  queue: "Book a free clinic queue visit",
  decide: "Get a rough quote in 48 hours",
  fix: "Book a free 30-min consultation",
  learn: "Message us",
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Post files are ES modules holding one object literal: evaluate it without a bundler.
function loadPosts(root, dir) {
  return fs
    .readdirSync(path.join(root, dir))
    .filter((n) => n.endsWith(".js"))
    .map((f) => {
      const src = fs.readFileSync(path.join(root, dir, f), "utf8").replace(/export default post;?\s*$/, "post;");
      const post = vm.runInNewContext(src);
      const slug = f.replace(/\.js$/, "");
      const words = `${post.hook} ${post.body}`.split(/\s+/).filter(Boolean).length;
      return {
        ...post,
        slug,
        route: `/blog/${slug}`,
        url: `${SITE}/blog/${slug}`,
        tag: [INDUSTRY[post.industry], SERIES[post.series]].filter(Boolean).join(" · "),
        readMins: Math.max(3, Math.round(words / 200)),
      };
    })
    .sort((a, b) => a.order - b.order);
}

/* ── HTML ── */

const inline = (text) =>
  inlineTokens(text)
    .map((t) => {
      if (t.type === "strong") return `<strong>${esc(t.text)}</strong>`;
      if (t.type === "em") return `<em>${esc(t.text)}</em>`;
      if (t.type === "link") return `<a href="${esc(t.href)}">${esc(t.text)}</a>`;
      return esc(t.text);
    })
    .join("");

const table = (lines, className) => {
  const [head, ...body] = splitRows(lines);
  const th = head.map((h) => `<th scope="col">${esc(h)}</th>`).join("");
  const rows = body.map((r) => `<tr>${r.map((c, j) => (j === 0 && head[0] === "" ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join("")}</tr>`).join("");
  return `<table class="${className}"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table>`;
};

const VISUAL = {
  flow: (lines) =>
    `<ol class="vis-flow">${splitPairs(lines)
      .map(([title, detail], i) => `<li class="vis-flow__step"><span class="vis-flow__num">${i + 1}</span><div><strong class="vis-flow__title">${esc(title)}</strong>${detail ? `<span class="vis-flow__detail">${esc(detail)}</span>` : ""}</div></li>`)
      .join("")}</ol>`,
  compare: (lines) => table(lines, "vis-cmp"),
  board: (lines) => table(lines, "vis-cmp"),
  bars: (lines) => `<ul>${splitPairs(lines).map(([label, value, shown]) => `<li>${esc(label)}: <strong>${esc(shown || value)}</strong></li>`).join("")}</ul>`,
  chat: (lines) =>
    `<div class="vis-chat">${lines
      .map((l) => `<p class="vis-chat__msg ${/^in:/i.test(l) ? "is-in" : "is-out"}">${esc(l.replace(/^(in|out):\s*/i, ""))}</p>`)
      .join("")}</div>`,
};

function markdownHtml(src) {
  return parseMarkdown(src)
    .map((b) => {
      switch (b.type) {
        case "visual":
          return `<figure class="vis vis--${b.visual}">${VISUAL[b.visual](b.lines)}${b.caption ? `<figcaption class="vis__cap">${esc(b.caption)}</figcaption>` : ""}</figure>`;
        case "h2":
          return `<h2 id="${slugify(b.text)}">${inline(b.text)}</h2>`;
        case "h3":
          return `<h3>${inline(b.text)}</h3>`;
        case "quote":
          return `<blockquote>${inline(b.text)}</blockquote>`;
        case "ul":
          return `<ul>${b.items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`;
        case "ol":
          return `<ol>${b.items.map((t) => `<li>${inline(t)}</li>`).join("")}</ol>`;
        default:
          return `<p>${inline(b.text)}</p>`;
      }
    })
    .join("\n");
}

const prettyDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function postHtml(post) {
  const faqs = (post.faqs || [])
    .map((f) => `<div class="post__qa"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`)
    .join("");
  return `<main id="main"><article class="post">
<header class="post__head"><div class="wrap post__col">
<p class="post__crumbs"><a class="post__back" href="/blog">Journal</a> <span class="jr__tag">${esc(post.tag)}</span></p>
<h1 class="post__title">${esc(post.title)}</h1>
<p class="post__hook">${esc(post.hook)}</p>
<p class="post__meta">Hangoutech team · <time datetime="${post.date}">${prettyDate(post.date)}</time> · ${post.readMins} min read</p>
</div></header>
<div class="wrap post__col">
<div class="prose post__body">
${markdownHtml(post.body)}
</div>
${faqs ? `<section class="prose post__faq"><h2 id="common-questions">Common questions</h2>${faqs}</section>` : ""}
<p class="post__aside">Hangoutech builds software for ${esc(INDUSTRY[post.industry])} teams. <a href="/industries/${post.industry}">See how we work with ${esc(INDUSTRY[post.industry])}</a> · <a href="/contact">${esc(CTA[post.cta] || CTA.learn)}</a></p>
</div>
</article></main>`;
}

function blogIndexHtml(posts) {
  const groups = Object.entries(INDUSTRY)
    .map(([key, name]) => {
      const list = posts.filter((p) => p.industry === key);
      if (!list.length) return "";
      const items = list
        .map((p) => `<li class="jr__item"><span class="jr__tag">${esc(p.tag)}</span><a class="jr__link" href="${p.route}"><h3 class="jr__title">${esc(p.title)}</h3><p class="jr__hook">${esc(p.hook)}</p></a><span class="jr__state">${p.readMins} min read</span></li>`)
        .join("");
      return `<h2 class="display-3">${esc(name)}</h2><ul class="jr__list">${items}</ul>`;
    })
    .join("\n");
  return `<main id="main"><section class="phero"><div class="wrap"><p class="eyebrow">Journal</p><h1 class="display-1 phero__title">Notes from the workbench.</h1><p class="lede phero__lede">Short, practical guides from real projects and from running our own products. Written for operators and founders, not for search engines.</p></div></section>
<section class="sec--tight"><div class="wrap">
${groups}
</div></section></main>`;
}

/* ── Structured data ── */

const ORG = { "@type": "Organization", "@id": `${SITE}/#org`, name: "Hangoutech", url: SITE, logo: `${SITE}/favicon.ico` };

function postSchema(post) {
  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${post.url}#article`,
      headline: post.title,
      description: post.meta.description,
      keywords: post.meta.keywords,
      articleSection: INDUSTRY[post.industry],
      inLanguage: "en-IN",
      datePublished: post.date,
      dateModified: post.date,
      url: post.url,
      mainEntityOfPage: post.url,
      author: ORG,
      publisher: ORG,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: post.url },
      ],
    },
  ];
  if (post.faqs && post.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function blogSchema(posts) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE}/blog#blog`,
    name: "Hangoutech Journal",
    url: `${SITE}/blog`,
    publisher: ORG,
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: p.url, datePublished: p.date })),
  };
}

// JSON inside <script> must not be able to close the tag.
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

/* ── llms.txt ── */

function llmsTxt(posts, industries) {
  const byIndustry = Object.entries(INDUSTRY)
    .map(([key, name]) => {
      const list = posts.filter((p) => p.industry === key).map((p) => `- [${p.title}](${p.url}): ${p.meta.description}`);
      return list.length ? `### ${name}\n\n${list.join("\n")}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
  return `# Hangoutech

> Software development company in Walajapet, Tamil Nadu, India. We design and build mobile apps, web platforms, AI agents, custom ERP and IoT for healthcare, EdTech, logistics, retail & D2C and agriculture businesses across India.

- Contact: info@hangoutech.com, +91 96983 38807, ${SITE}/contact
- Clinic queue systems for small clinics, dental practices and labs are built for each clinic. We offer a free clinic visit to see where the wait comes from.

## Industries

${industries.map((i) => `- [${INDUSTRY[i.key]}](${SITE}/industries/${i.key}): ${i.description}`).join("\n")}

## Our own products

- [Gaadi Tracker](https://gaaditracker.in/): Android fleet and driver-hisab app for taxi, auto and lorry owners with 2 to 50 vehicles. Works offline, driver app in Tamil, Hindi, English, Tanglish and Hinglish.
- [DostXpress](https://dostxpress.com/): Peer-to-peer intercity delivery through verified travellers, with OTP handover.

## Journal

Plain-English guides written from real projects.

${byIndustry}

## Other pages

- [Services](${SITE}/services)
- [Case studies](${SITE}/case-studies)
- [About](${SITE}/about)
- [Contact](${SITE}/contact)
`;
}

module.exports = { loadPosts, postHtml, blogIndexHtml, postSchema, blogSchema, jsonLd, llmsTxt };
