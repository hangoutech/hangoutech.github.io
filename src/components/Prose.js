import React from "react";
import { Link } from "react-router-dom";
import Visual, { isVisual } from "./Visuals";

/*
 * A small Markdown subset for journal posts:
 *   ## Heading, ### Subheading, - bullets, 1. numbered, > callout,
 *   **bold**, *italic*, [link](/internal or https://external), blank line = new paragraph,
 *   and :::flow / :::compare / :::bars / :::chat / :::board visual blocks (see Visuals.js).
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

const inline = (text) =>
  text.split(INLINE).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith("/") ? (
        <Link key={i} to={href}>{label}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
      );
    }
    return part;
  });

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Pull out :::visual blocks first, then split the text between them into paragraphs.
function parse(src) {
  const blocks = [];
  const re = /^:::(\w+)[ \t]*(.*)\n([\s\S]*?)\n:::[ \t]*$/gm;
  let last = 0;
  for (let m; (m = re.exec(src)); ) {
    blocks.push(...parseText(src.slice(last, m.index)));
    if (!isVisual(m[1])) throw new Error(`Unknown visual block :::${m[1]}`);
    const lines = m[3].split("\n").map((l) => l.trim()).filter(Boolean);
    blocks.push({ type: "visual", visual: m[1], caption: m[2].trim(), lines });
    last = m.index + m[0].length;
  }
  blocks.push(...parseText(src.slice(last)));
  return blocks;
}

function parseText(src) {
  const blocks = [];
  if (!src.trim()) return blocks;
  for (const chunk of src.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim());
    const first = lines[0];
    if (first.startsWith("### ")) blocks.push({ type: "h3", text: first.slice(4) });
    else if (first.startsWith("## ")) blocks.push({ type: "h2", text: first.slice(3) });
    else if (first.startsWith("> ")) blocks.push({ type: "quote", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") });
    else if (/^- /.test(first)) blocks.push({ type: "ul", items: lines.map((l) => l.replace(/^- /, "")) });
    else if (/^\d+\. /.test(first)) blocks.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\.\s/, "")) });
    else blocks.push({ type: "p", text: lines.join(" ") });
  }
  return blocks;
}

const Prose = ({ source, className = "" }) => (
  <div className={`prose ${className}`}>
    {parse(source).map((b, i) => {
      switch (b.type) {
        case "visual":
          return <Visual key={i} type={b.visual} caption={b.caption} lines={b.lines} />;
        case "h2":
          return <h2 key={i} id={slugify(b.text)}>{inline(b.text)}</h2>;
        case "h3":
          return <h3 key={i}>{inline(b.text)}</h3>;
        case "quote":
          return <blockquote key={i}>{inline(b.text)}</blockquote>;
        case "ul":
          return <ul key={i}>{b.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ul>;
        case "ol":
          return <ol key={i}>{b.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ol>;
        default:
          return <p key={i}>{inline(b.text)}</p>;
      }
    })}
  </div>
);

export default Prose;
