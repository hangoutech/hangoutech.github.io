import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { Wordmark } from "./Header";
import { CONTACT, INDUSTRIES, PRODUCTS } from "../data/site";
import "./Footer.scss";

/* Outline wordmark sized to the exact width of the content column, so it is
   always optically centred. Draws itself in once, fades downward like a
   watermark, and a soft spotlight follows the pointer. */
const WORD = "hangoutech";
const FONT_SIZE = 200;
const LETTER_SPACING = 0; // em
const FONT = "Kalam, 'Comic Sans MS', cursive"; // the site's handwriting font

const Watermark = () => {
  const svgRef = useRef(null);
  const textRef = useRef(null);
  const inView = useInView(svgRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [box, setBox] = useState(null);
  const [spot, setSpot] = useState(null);
  const [drawn, setDrawn] = useState(false); // drop the dash pattern once drawn
  // line weights are in screen px; scale them down a little on small screens
  const [k, setK] = useState(1);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([entry]) => {
      setK(Math.max(0.5, Math.min(1, entry.contentRect.width / 1100)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    // Fit the viewBox to the ink of the letters (not the font's line box), so
    // there is no dead space above the ascenders or below the "g".
    const measure = () => {
      if (!alive || !textRef.current) return;
      const b = textRef.current.getBBox();
      if (!b.width) return;
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `700 ${FONT_SIZE}px Kalam`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${FONT_SIZE * LETTER_SPACING}px`;
      const m = ctx.measureText(WORD);
      const pad = 8; // room for the outer line, which sits ~5px outside the letters
      const hasInk = m.actualBoundingBoxAscent > 0;
      const left = "letterSpacing" in ctx && hasInk ? -m.actualBoundingBoxLeft : b.x;
      const right = "letterSpacing" in ctx && hasInk ? m.actualBoundingBoxRight : b.x + b.width;
      const top = hasInk ? -m.actualBoundingBoxAscent : b.y;
      const bottom = hasInk ? m.actualBoundingBoxDescent : b.y + b.height;
      setBox({ x: left - pad, y: top - pad, w: right - left + pad * 2, h: bottom - top + pad * 2 });
    };
    measure();
    if (document.fonts && document.fonts.load) {
      document.fonts.load(`700 ${FONT_SIZE}px Kalam`, WORD).then(measure, measure);
      document.fonts.ready.then(measure);
    }
    return () => {
      alive = false;
    };
  }, []);

  // One-time shimmer: once the outline has drawn itself in, a glow sweeps across
  // the word left to right. After that the glow follows the cursor.
  const sweepRef = useRef(null);
  useEffect(() => {
    if (!inView || !box || reduce) return undefined;
    const y = box.y + box.h * 0.45;
    const r = box.w * 0.16;
    const start = setTimeout(() => {
      sweepRef.current = animate(box.x - r, box.x + box.w + r, {
        duration: 1.8,
        ease: [0.45, 0, 0.25, 1],
        onUpdate: (x) => setSpot({ x, y }),
        onComplete: () => {
          sweepRef.current = null;
          setSpot(null);
        },
      });
    }, 2300);
    return () => {
      clearTimeout(start);
      if (sweepRef.current) sweepRef.current.stop();
    };
  }, [inView, box, reduce]);

  const onMove = (e) => {
    if (!box || !svgRef.current) return;
    if (sweepRef.current) {
      sweepRef.current.stop(); // the visitor takes over from the shimmer
      sweepRef.current = null;
    }
    const r = svgRef.current.getBoundingClientRect();
    setSpot({
      x: box.x + ((e.clientX - r.left) / r.width) * box.w,
      y: box.y + ((e.clientY - r.top) / r.height) * box.h,
    });
  };

  const draw = !reduce && box && !drawn;
  const common = {
    x: 0,
    y: 0,
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: FONT_SIZE,
    letterSpacing: `${LETTER_SPACING}em`,
    fill: "none",
    vectorEffect: "non-scaling-stroke",
  };

  return (
    <svg
      ref={svgRef}
      className="ftr__mark"
      viewBox={box ? `${box.x} ${box.y} ${box.w} ${box.h}` : "0 -160 1000 200"}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      onPointerMove={onMove}
      onPointerLeave={() => setSpot(null)}
      style={{ visibility: box ? "visible" : "hidden" }}
    >
      <defs>
        {/* the four logo colours, left to right */}
        <linearGradient
          id="ftr-brand"
          gradientUnits="userSpaceOnUse"
          x1={box ? box.x : 0}
          x2={box ? box.x + box.w : 1000}
          y1="0"
          y2="0"
        >
          <stop offset="0" stopColor="#dc3d2e" />
          <stop offset="0.36" stopColor="#4f7cf0" />
          <stop offset="0.66" stopColor="#f6a821" />
          <stop offset="1" stopColor="#2fb066" />
        </linearGradient>
        {/* watermark fade, top to bottom */}
        <linearGradient id="ftr-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.4" />
        </linearGradient>
        <mask id="ftr-mask" maskUnits="userSpaceOnUse" x="-10000" y="-10000" width="20000" height="20000">
          {box && <rect x={box.x - 40} y={box.y - 40} width={box.w + 80} height={box.h + 80} fill="url(#ftr-fade)" />}
        </mask>
        {/* halftone dots inside the letters */}
        <pattern id="ftr-dots" patternUnits="userSpaceOnUse" width="9" height="9">
          <circle cx="4.5" cy="4.5" r="1.15" fill="#fff" />
        </pattern>
        <radialGradient
          id="ftr-spot"
          gradientUnits="userSpaceOnUse"
          cx={spot ? spot.x : 0}
          cy={spot ? spot.y : 0}
          r={box ? box.w * 0.16 : 160}
        >
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/*
        Stacked strokes, all centred on the letter edges, then the word filled
        with the footer colour on top. What survives is two clean outer lines
        (overlapping letters like "te" and "ch" never show inner lines):
          outer faint line : 4.5–5.5px outside the edge
          main line        : 0–1.6px outside the edge
      */}
      <motion.text
        ref={textRef}
        {...common}
        stroke="url(#ftr-brand)"
        strokeOpacity="0.5"
        strokeWidth={11 * k}
        mask="url(#ftr-mask)"
        strokeDasharray={draw ? 1400 : undefined}
        initial={false}
        animate={draw ? { strokeDashoffset: inView ? 0 : 1400 } : undefined}
        transition={{ duration: 2.6, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
        onAnimationComplete={() => inView && setDrawn(true)}
      >
        {WORD}
      </motion.text>
      <text {...common} stroke="#121a2c" strokeWidth={9 * k}>
        {WORD}
      </text>
      <motion.text
        {...common}
        stroke="url(#ftr-brand)"
        strokeWidth={3.2 * k}
        mask="url(#ftr-mask)"
        strokeDasharray={draw ? 1400 : undefined}
        initial={false}
        animate={draw ? { strokeDashoffset: inView ? 0 : 1400 } : undefined}
        transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1] }}
      >
        {WORD}
      </motion.text>
      <text
        {...common}
        className={`ftr__mark-spot ${spot ? "is-on" : ""}`}
        stroke="url(#ftr-spot)"
        strokeWidth={11 * k}
      >
        {WORD}
      </text>
      <text {...common} fill="#121a2c" stroke="none">
        {WORD}
      </text>
      <motion.text
        {...common}
        fill="url(#ftr-dots)"
        stroke="none"
        mask="url(#ftr-mask)"
        initial={false}
        animate={{ opacity: inView || reduce ? 0.14 : 0 }}
        transition={{ duration: 1.2, delay: reduce ? 0 : 1.6 }}
      >
        {WORD}
      </motion.text>
    </svg>
  );
};

const Footer = () => (
  <footer className="ftr">
    <div className="wrap">
      <div className="ftr__top">
        <div className="ftr__brand">
          <Wordmark light />
          <p className="ftr__blurb">
            A software development company from Walajapet, Tamil Nadu. We design and build mobile apps, web
            platforms and custom software for growing businesses.
          </p>
          <p className="hand ftr__sign">made with filter coffee in Tamil Nadu ☕</p>
        </div>

        <div className="ftr__cols">
          <div>
            <h3 className="ftr__h">Industries</h3>
            {INDUSTRIES.map((i) => (
              <Link key={i.key} to={i.path} className="ftr__a">
                {i.title}
              </Link>
            ))}
          </div>
          <div>
            <h3 className="ftr__h">Company</h3>
            <Link to="/services" className="ftr__a">Services</Link>
            <Link to="/case-studies" className="ftr__a">Our work</Link>
            <Link to="/about" className="ftr__a">About</Link>
            <Link to="/tech-stack" className="ftr__a">Tech stack</Link>
            <Link to="/careers" className="ftr__a">Careers</Link>
            <Link to="/blog" className="ftr__a">Journal</Link>
            <Link to="/contact" className="ftr__a">Contact</Link>
          </div>
          <div>
            <h3 className="ftr__h">Our products</h3>
            {PRODUCTS.map((p) => (
              <a key={p.key} href={p.url} target="_blank" rel="noopener noreferrer" className="ftr__a">
                {p.name} <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <h3 className="ftr__h ftr__h--gap">Say hello</h3>
            <a href={`mailto:${CONTACT.email}`} className="ftr__a">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="ftr__a">{CONTACT.phone}</a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ftr__a">Instagram <FiArrowUpRight aria-hidden="true" /></a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="ftr__a">LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <Watermark />

      <div className="ftr__bottom">
        <span>© {new Date().getFullYear()} Hangoutech Private Limited</span>
        <span className="ftr__addr">{CONTACT.address.join(" ")}</span>
        <div className="ftr__socials">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ftr__social" aria-label="Hangoutech on Instagram">
            <FaInstagram />
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="ftr__social" aria-label="Hangoutech on LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
