import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate, AnimatePresence } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

/* Fade + lift into view once. */
export const Reveal = ({ as = "div", delay = 0, y = 24, children, className, ...rest }) => {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
};

/* Parent that staggers its <StaggerItem> children. */
export const Stagger = ({ as = "div", gap = 0.08, delay = 0, children, className, ...rest }) => {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Comp>
  );
};

export const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export const StaggerItem = ({ as = "div", children, className, ...rest }) => {
  const Comp = motion[as] || motion.div;
  return (
    <Comp className={className} variants={itemVariants} {...rest}>
      {children}
    </Comp>
  );
};

/* Headline that rises word by word. */
export const SplitWords = ({ text, className, delay = 0, as = "span" }) => {
  const words = text.split(" ");
  const Comp = as;
  return (
    <Comp className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.06 }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
};

/* Turmeric highlighter that swipes in behind a phrase. */
export const Mark = ({ children, delay = 0.4, inView = true, color }) => {
  const props = inView
    ? { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true, margin: "-10% 0px" } }
    : { initial: { scaleX: 0 }, animate: { scaleX: 1 } };
  return (
    <span className="mark">
      <motion.span
        className="mark__swipe"
        aria-hidden="true"
        style={color ? { background: color } : undefined}
        transition={{ duration: 0.7, ease: EASE, delay }}
        {...props}
      />
      {children}
    </span>
  );
};

/* Hand-drawn strokes that draw themselves. */
const PATHS = {
  underline: { d: "M4 14 C 60 4, 140 4, 196 10 S 260 18, 296 8", vb: "0 0 300 22" },
  circle: {
    d: "M150 8 C 60 6, 8 22, 10 46 C 12 74, 90 86, 168 82 C 250 78, 296 60, 290 36 C 284 12, 210 2, 120 12",
    vb: "0 0 300 92",
  },
  arrow: { d: "M6 10 C 40 6, 78 22, 92 58 M 78 48 L 92 60 L 100 44", vb: "0 0 110 70" },
  arrowLeft: { d: "M104 10 C 70 6, 32 22, 18 58 M 32 48 L 18 60 L 10 44", vb: "0 0 110 70" },
  arrowUp: { d: "M70 64 C 40 60, 16 44, 14 10 M 4 22 L 14 8 L 26 20", vb: "0 0 80 70" },
  squiggle: { d: "M4 12 Q 14 2, 24 12 T 44 12 T 64 12 T 84 12 T 104 12 T 124 12", vb: "0 0 128 24" },
};

export const Scribble = ({ shape = "underline", color = "var(--blue)", width = 3, delay = 0.3, className, style, inView = true }) => {
  const p = PATHS[shape];
  const anim = inView
    ? { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true, margin: "-10% 0px" } }
    : { initial: { pathLength: 0 }, animate: { pathLength: 1 } };
  return (
    <svg viewBox={p.vb} className={className} style={style} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <motion.path
        d={p.d}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        transition={{ duration: 1.1, ease: EASE, delay }}
        {...anim}
      />
    </svg>
  );
};

/* Counts up once visible. Accepts "20+", "3.2x", "75%".
   The real value is always in the DOM (search engines don't scroll, so they'd
   otherwise read "0%"); the count-up is an overlay shown only while it runs. */
export const Counter = ({ value, duration = 1.6 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const match = String(value).match(/^([^\d]*)([\d.]+)(.*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : "";
  const decimals = match && match[2].includes(".") ? match[2].split(".")[1].length : 0;
  const [display, setDisplay] = useState(null); // null = not animating

  useEffect(() => {
    if (!inView || reduce || !match) return;
    const controls = animate(0, target, {
      duration,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
      onComplete: () => setDisplay(null),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!match) return <span>{value}</span>;
  const counting = display !== null;
  return (
    <span ref={ref} className="counter">
      <span className={counting ? "counter__real is-hidden" : "counter__real"}>{value}</span>
      {counting && (
        <span className="counter__anim" aria-hidden="true">
          {prefix}
          {display.toFixed(decimals)}
          {suffix}
        </span>
      )}
    </span>
  );
};

/* Element that follows the pointer slightly, for a tactile feel. */
export const useTilt = (strength = 10) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      setPos({
        x: ((e.clientX - r.left) / r.width - 0.5) * strength,
        y: ((e.clientY - r.top) / r.height - 0.5) * strength,
      });
    };
    const leave = () => setPos({ x: 0, y: 0 });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduce, strength]);
  return [ref, pos];
};

/* Cycles through words a set number of times, then settles on a final word.
   Pauses while `paused` is true or while off-screen; reduced motion shows the final word. */
export const Rotator = ({ words, final, cycles = 2, interval = 2200, start = 0, paused = false, className = "" }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [step, setStep] = useState(0);
  const total = words.length * cycles;
  const done = reduce || step >= total;
  const word = done ? final ?? words[0] : words[step % words.length];

  useEffect(() => {
    if (done || paused || !inView) return undefined;
    const t = setTimeout(() => setStep((n) => n + 1), step === 0 ? start + interval : interval);
    return () => clearTimeout(t);
  }, [done, paused, inView, step, start, interval]);

  return (
    <motion.span ref={ref} layout className={`rot ${className}`} aria-hidden="true" transition={{ duration: 0.5, ease: EASE }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          className="rot__word"
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
};
