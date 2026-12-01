import React, { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import { SplitWords, EASE, Scribble } from "./motion";
import "./Shared.scss";

/* Inner-page hero: eyebrow, big headline, lede, optional slot on the right. */
export const PageHero = ({ eyebrow, title, lede, note, children, accent }) => (
  <section className="phero" style={accent ? { "--acc": accent } : undefined}>
    <div className="wrap">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {eyebrow}
      </motion.p>
      <h1 className="display-1 phero__title">
        <SplitWords text={title} delay={0.12} />
      </h1>
      <div className="phero__row">
        {lede && (
          <motion.p
            className="lede phero__lede"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
          >
            {lede}
          </motion.p>
        )}
        {note && (
          <motion.div
            className="phero__note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Scribble shape="arrowLeft" color="var(--acc, var(--blue))" width={2} delay={1} inView={false} className="phero__arrow" />
            <span className="hand">{note}</span>
          </motion.div>
        )}
      </div>
      {children && (
        <motion.div
          className="phero__extra"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  </section>
);

/* Accessible accordion item. */
export const AccordionItem = ({ q, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`acc ${open ? "is-open" : ""}`}>
      <h3 className="acc__h">
        <button className="acc__q" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          <span>{q}</span>
          <span className="acc__icon" aria-hidden="true">
            <FiPlus />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="acc__a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="acc__inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
