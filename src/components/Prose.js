import React from "react";
import { Link } from "react-router-dom";
import Visual from "./Visuals";
import { parseMarkdown, inlineTokens, slugify } from "./markdown";

/* Renders a journal post's Markdown (syntax in ./markdown.js). */

const inline = (text) =>
  inlineTokens(text).map((t, i) => {
    switch (t.type) {
      case "strong":
        return <strong key={i}>{t.text}</strong>;
      case "em":
        return <em key={i}>{t.text}</em>;
      case "link":
        return t.href.startsWith("/") ? (
          <Link key={i} to={t.href}>{t.text}</Link>
        ) : (
          <a key={i} href={t.href} target="_blank" rel="noopener noreferrer">{t.text}</a>
        );
      default:
        return t.text;
    }
  });

const Prose = ({ source, className = "" }) => (
  <div className={`prose ${className}`}>
    {parseMarkdown(source).map((b, i) => {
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
