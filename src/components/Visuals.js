import React from "react";
import { motion } from "framer-motion";
import { EASE } from "./motion";
import "./Visuals.scss";

/*
 * Visual blocks for journal posts, written in post Markdown as
 *   :::type Optional caption
 *   ...lines...
 *   :::
 * flow    "Step title :: short detail" per line
 * compare "| A | B |" rows, first row is the header (leave the first header cell empty for row labels)
 * bars    "Label :: value :: shown as" per line; the last bar is highlighted
 * chat    "out: message" (from the business) or "in: message" (from the customer)
 * board   like compare, drawn as the waiting-room TV
 */

const inView = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" } };

const Figure = ({ type, caption, children }) => (
  <motion.figure className={`vis vis--${type}`} {...inView} transition={{ duration: 0.6, ease: EASE }}>
    {children}
    {caption && <figcaption className="vis__cap">{caption}</figcaption>}
  </motion.figure>
);

const pairs = (lines) => lines.map((l) => l.split("::").map((s) => s.trim()));
const rows = (lines) => lines.map((l) => l.replace(/^\||\|$/g, "").split("|").map((s) => s.trim()));

const Flow = ({ lines, caption }) => (
  <Figure type="flow" caption={caption}>
    <ol className="vis-flow">
      {pairs(lines).map(([title, detail], i) => (
        <motion.li
          key={i}
          className="vis-flow__step"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.08 }}
        >
          <span className="vis-flow__num">{i + 1}</span>
          <div>
            <strong className="vis-flow__title">{title}</strong>
            {detail && <span className="vis-flow__detail">{detail}</span>}
          </div>
        </motion.li>
      ))}
    </ol>
  </Figure>
);

const Compare = ({ lines, caption }) => {
  const [head, ...body] = rows(lines);
  const labelled = head[0] === "";
  return (
    <Figure type="compare" caption={caption}>
      <table className={`vis-cmp ${labelled ? "vis-cmp--labelled" : ""}`}>
        <thead>
          <tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                labelled && j === 0 ? (
                  <th key={j} scope="row">{c}</th>
                ) : (
                  <td key={j} data-label={head[j]}>{c}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
};

const Bars = ({ lines, caption }) => {
  const data = pairs(lines).map(([label, value, shown]) => ({ label, value: parseFloat(value), shown: shown || value }));
  const max = Math.max(...data.map((d) => d.value));
  return (
    <Figure type="bars" caption={caption}>
      <div className="vis-bars">
        {data.map((d, i) => (
          <div key={i} className={`vis-bars__row ${i === data.length - 1 ? "is-hi" : ""}`}>
            <span className="vis-bars__label">{d.label}</span>
            <div className="vis-bars__track">
              <motion.span
                className="vis-bars__bar"
                initial={{ width: 0 }}
                whileInView={{ width: `${(d.value / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.15 }}
              />
            </div>
            <span className="vis-bars__val">{d.shown}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
};

const Chat = ({ lines, caption }) => (
  <Figure type="chat" caption={caption}>
    <div className="vis-chat">
      {lines.map((l, i) => {
        const out = !/^in:/i.test(l);
        return (
          <motion.p
            key={i}
            className={`vis-chat__msg ${out ? "is-out" : "is-in"}`}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.15 + i * 0.25 }}
          >
            {l.replace(/^(in|out):\s*/i, "")}
          </motion.p>
        );
      })}
    </div>
  </Figure>
);

const Board = ({ lines, caption }) => {
  const [head, ...body] = rows(lines);
  return (
    <Figure type="board" caption={caption}>
      <div className="vis-board" role="table" aria-label={caption || "Queue display"}>
        <div className="vis-board__row vis-board__row--head" role="row">
          {head.map((h, i) => <span key={i} role="columnheader">{h}</span>)}
        </div>
        {body.map((r, i) => (
          <div key={i} className="vis-board__row" role="row">
            {r.map((c, j) => <span key={j} role="cell" className={j === 1 ? "is-now" : ""}>{c}</span>)}
          </div>
        ))}
      </div>
    </Figure>
  );
};

const TYPES = { flow: Flow, compare: Compare, bars: Bars, chat: Chat, board: Board };

export const isVisual = (type) => type in TYPES;

const Visual = ({ type, caption, lines }) => {
  const C = TYPES[type];
  return <C caption={caption} lines={lines} />;
};

export default Visual;
