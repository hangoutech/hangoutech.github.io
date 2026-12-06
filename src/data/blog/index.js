/*
 * Journal posts. Each post is one file in ./posts, named after its URL slug:
 * ./posts/clinic-queue-system-guide.js -> /blog/clinic-queue-system-guide
 *
 * New files are picked up automatically here and by scripts/prerender-routes.js
 * (which also adds them to the built sitemap). Keep `meta` as a flat object of
 * plain strings: the prerender script reads it with a regex.
 */
import { INDUSTRIES } from "../site";

export const SERIES = {
  "clinic-queue": {
    title: "Clinic Queue series",
    short: "Clinic Queue",
    blurb: "Six short guides for small clinics, dental practices and labs on fixing the waiting room.",
    industry: "healthcare",
  },
};

// Industry key -> how we refer to the reader's organisation in CTAs.
const ORG = {
  healthcare: "clinic",
  edtech: "institute",
  logistics: "fleet",
  "retail-d2c": "brand",
  agriculture: "FPO or agribusiness",
};

// Contact form industry option for each industry key.
export const CONTACT_INDUSTRY = {
  healthcare: "Healthcare",
  edtech: "EdTech",
  logistics: "Logistics",
  "retail-d2c": "Retail / D2C",
  agriculture: "Agriculture",
};

export const ctaFor = (post) => {
  const q = new URLSearchParams({ industry: CONTACT_INDUSTRY[post.industry], from: post.slug });
  const org = ORG[post.industry];
  switch (post.cta) {
    case "queue":
      q.set("ask", "queue-visit");
      return {
        title: "Want to see where your wait comes from?",
        sub: "We'll visit your clinic, watch one busy OPD hour, and show you where the wait comes from. Free, and no obligation.",
        button: "Book a free clinic queue visit",
        to: `/contact?${q}`,
        note: "we build each queue around how your desk already works",
      };
    case "decide":
      q.set("ask", "quote");
      return {
        title: "Want a real number instead of a range?",
        sub: `Tell us how your ${org} works today. We'll come back with a rough quote and timeline within 48 hours.`,
        button: "Get a rough quote in 48 hours",
        to: `/contact?${q}`,
        note: "no sales calls unless you ask for one",
      };
    case "fix":
      q.set("ask", "consult");
      return {
        title: `Want this set up for your ${org}?`,
        sub: "Book a free 30-minute call. We'll look at how you work today and tell you honestly what to fix first.",
        button: "Book a free 30-min consultation",
        to: `/contact?${q}`,
        note: "a real person replies, usually the same day",
      };
    default:
      return {
        title: "Not sure what to fix first?",
        sub: "Tell us how you work today. We'll tell you what to fix first, for free. Even if the answer is \"you don't need software yet\".",
        button: "Message us",
        to: `/contact?${q}`,
        note: "a real person replies, usually the same day",
      };
  }
};

const ctx = require.context("./posts", false, /\.js$/);

const wordCount = (s) => s.split(/\s+/).filter(Boolean).length;

export const POSTS = ctx
  .keys()
  .map((k) => {
    const post = ctx(k).default;
    const slug = k.replace(/^\.\//, "").replace(/\.js$/, "");
    const industry = INDUSTRIES.find((i) => i.key === post.industry);
    return {
      ...post,
      slug,
      path: `/blog/${slug}`,
      tag: post.series ? `${industry.title} · ${SERIES[post.series].short}` : industry.title,
      color: industry.color,
      readMins: Math.max(3, Math.round(wordCount(`${post.hook} ${post.body}`) / 200)),
    };
  })
  .sort((a, b) => a.order - b.order);

export const postBySlug = (slug) => POSTS.find((p) => p.slug === slug);

export const postsForIndustry = (key) => POSTS.filter((p) => p.industry === key);

// Same series first, then same industry; never the post itself.
export const relatedPosts = (post, n = 3) => {
  const others = POSTS.filter((p) => p.slug !== post.slug);
  const series = post.series ? others.filter((p) => p.series === post.series) : [];
  const industry = others.filter((p) => p.industry === post.industry && !series.includes(p));
  return [...series, ...industry].slice(0, n);
};
