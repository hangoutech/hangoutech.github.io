import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import { PageHero } from "../../components/Shared";
import { Reveal, Stagger, StaggerItem, EASE } from "../../components/motion";
import CtaBand from "../../components/CtaBand";
import { categories, industryStacks } from "../../data/techstack";
import { INDUSTRIES } from "../../data/site";
import "./TechStackPage.scss";

const industryColor = (name) => INDUSTRIES.find((i) => i.title === name)?.color || "var(--blue)";

const TechStackPage = () => {
  const [active, setActive] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === active);

  return (
    <>
      <Helmet>
        <title>Tech stack | Hangoutech</title>
        <meta
          name="description"
          content="The technologies Hangoutech uses: React, Next.js, Flutter, native Android and iOS, Node.js, Python, PostgreSQL, AWS and more, chosen per project."
        />
        <link rel="canonical" href="https://hangoutech.com/tech-stack" />
      </Helmet>

      <PageHero
        eyebrow="Tech stack"
        title="The right tool, not the trendy one."
        lede="We pick technology based on your users, your team and how long the product has to live. Here's what's in our toolbox and when we reach for it."
      />

      <section className="sec--tight">
        <div className="wrap ts">
          <div className="ts__tabs" role="tablist" aria-label="Technology categories">
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                className={`ts__tab ${active === c.id ? "is-on" : ""}`}
                onClick={() => setActive(c.id)}
              >
                {active === c.id && (
                  <motion.span layoutId="ts-pill" className="ts__pill" transition={{ duration: 0.4, ease: EASE }} />
                )}
                <span className="ts__tab-label">{c.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="ts__panel"
            >
              <p className="lede ts__desc">{cat.desc}</p>
              <div className="ts__grid">
                {cat.techs.map((t, i) => (
                  <motion.div
                    key={t.name}
                    className="ts__tile"
                    style={{ "--tc": t.color }}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE, delay: i * 0.03 }}
                  >
                    <span className="ts__icon">{t.icon}</span>
                    <span className="ts__name">{t.name}</span>
                    <span className="ts__note">{t.note}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="sec sec--white">
        <div className="wrap">
          <div className="sec-head">
            <Reveal as="p" className="eyebrow">By industry</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              What we usually start with.
            </Reveal>
          </div>
          <Stagger className="ts__inds" gap={0.06}>
            {industryStacks.map((s) => (
              <StaggerItem key={s.industry} className="ts__ind" style={{ "--c": industryColor(s.industry) }}>
                <h3 className="ts__ind-title">
                  <span className="ts__ind-dot" />
                  {s.industry}
                </h3>
                <div className="chip-row">
                  {s.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand title="Not sure what your product needs?" sub="Tell us about your users and constraints. We'll recommend a stack and explain why, in plain language." />
    </>
  );
};

export default TechStackPage;
