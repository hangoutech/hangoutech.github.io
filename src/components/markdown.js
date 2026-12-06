/*
 * The journal's Markdown subset, as plain data. Shared by Prose.js (React) and
 * scripts/prerender-routes.js (static HTML for crawlers), so keep it CommonJS
 * with no imports.
 *
 *   ## Heading, ### Subheading, - bullets, 1. numbered, > callout,
 *   **bold**, *italic*, [link](/internal or https://external), blank line = new paragraph,
 *   and :::flow / :::compare / :::bars / :::chat / :::board visual blocks (see Visuals.js).
 */

const VISUALS = ["flow", "compare", "bars", "chat", "board"];

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

// "text **bold** [link](/x)" -> [{ type: "text" }, { type: "strong" }, { type: "link", href }]
function inlineTokens(text) {
  return text
    .split(INLINE)
    .filter((part) => part !== "")
    .map((part) => {
      if (part.startsWith("**")) return { type: "strong", text: part.slice(2, -2) };
      if (part.startsWith("*") && part.length > 2) return { type: "em", text: part.slice(1, -1) };
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) return { type: "link", text: link[1], href: link[2] };
      return { type: "text", text: part };
    });
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// "Title :: detail" lines and "| a | b |" rows used by the visual blocks.
const splitPairs = (lines) => lines.map((l) => l.split("::").map((s) => s.trim()));
const splitRows = (lines) => lines.map((l) => l.replace(/^\||\|$/g, "").split("|").map((s) => s.trim()));

function parseText(src) {
  const blocks = [];
  if (!src.trim()) return blocks;
  for (const chunk of src.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim());
    const first = lines[0];
    // A heading can sit directly above its text with no blank line between.
    if (/^#{2,3} /.test(first) && lines.length > 1) {
      blocks.push(...parseText(first), ...parseText(lines.slice(1).join("\n")));
    } else if (first.startsWith("### ")) blocks.push({ type: "h3", text: first.slice(4) });
    else if (first.startsWith("## ")) blocks.push({ type: "h2", text: first.slice(3) });
    else if (first.startsWith("> ")) blocks.push({ type: "quote", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") });
    else if (/^- /.test(first)) blocks.push({ type: "ul", items: lines.map((l) => l.replace(/^- /, "")) });
    else if (/^\d+\. /.test(first)) blocks.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\.\s/, "")) });
    else blocks.push({ type: "p", text: lines.join(" ") });
  }
  return blocks;
}

// Pull out :::visual blocks first, then split the text between them into paragraphs.
function parseMarkdown(src) {
  const blocks = [];
  const re = /^:::(\w+)[ \t]*(.*)\n([\s\S]*?)\n:::[ \t]*$/gm;
  let last = 0;
  for (let m; (m = re.exec(src)); ) {
    blocks.push(...parseText(src.slice(last, m.index)));
    if (!VISUALS.includes(m[1])) throw new Error(`Unknown visual block :::${m[1]}`);
    const lines = m[3].split("\n").map((l) => l.trim()).filter(Boolean);
    blocks.push({ type: "visual", visual: m[1], caption: m[2].trim(), lines });
    last = m.index + m[0].length;
  }
  blocks.push(...parseText(src.slice(last)));
  return blocks;
}

module.exports = { VISUALS, parseMarkdown, inlineTokens, slugify, splitPairs, splitRows };
