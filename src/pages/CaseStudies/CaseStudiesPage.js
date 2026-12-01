import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { PageHero } from "../../components/Shared";
import { EASE } from "../../components/motion";
import CtaBand from "../../components/CtaBand";
import { CASES, CASE_TAGS, TAG_COLORS } from "../../data/cases";
import "./CaseStudiesPage.scss";

const CaseCard = React.forwardRef(({ cs }, ref) => (
  <motion.article
    ref={ref}
    layout
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.98 }}
    transition={{ duration: 0.5, ease: EASE }}
    className="cs"
    style={{ "--c": TAG_COLORS[cs.tag] }}
  >
    <div className="cs__side">
      <span className="cs__tag">
        <span className="cs__dot" />
        {cs.tag}
      </span>
      <div className="cs__num">{cs.headline.value}</div>
      <div className="cs__numlabel">{cs.headline.label}</div>
      <dl className="cs__meta">
        <div>
          <dt>Client</dt>
          <dd>{cs.client}</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{cs.location}</dd>
        </div>
        <div>
          <dt>Timeline</dt>
          <dd>{cs.duration}</dd>
        </div>
      </dl>
    </div>
    <div className="cs__main">
      <h2 className="display-3 cs__title">{cs.title}</h2>
      <div className="cs__cols">
        <div>
          <h3 className="cs__h">The problem</h3>
          <p>{cs.problem}</p>
        </div>
        <div>
          <h3 className="cs__h">What we built</h3>
          <p>{cs.solution}</p>
        </div>
      </div>
      <h3 className="cs__h">What changed</h3>
      <ul className="cs__outcomes">
        {cs.outcome.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <div className="chip-row cs__stack">
        {cs.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </div>
  </motion.article>
));
CaseCard.displayName = "CaseCard";

const CaseStudiesPage = () => {
  const [tag, setTag] = useState("All");
  const list = tag === "All" ? CASES : CASES.filter((c) => c.tag === tag);

  return (
    <>
      <Helmet>
        <title>Case studies | Hangoutech</title>
        <meta
          name="description"
          content="Real projects from Hangoutech: a hospital management system, an EdTech LMS, a D2C storefront and a farmer app. The problems, what we built, and what changed."
        />
        <link rel="canonical" href="https://hangoutech.com/case-studies" />
      </Helmet>

      <PageHero
        eyebrow="Our work"
        title="Real projects. Numbers that moved."
        lede="Client names are kept private where we've been asked to. The problems, the builds and the results are real."
      />

      <section className="sec--tight cs-wrap">
        <div className="wrap">
          <LayoutGroup>
            <div className="cs-filter" role="tablist" aria-label="Filter by industry">
              {CASE_TAGS.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tag === t}
                  className={`cs-filter__btn ${tag === t ? "is-on" : ""}`}
                  onClick={() => setTag(t)}
                >
                  {tag === t && (
                    <motion.span layoutId="cs-pill" className="cs-filter__pill" transition={{ duration: 0.4, ease: EASE }} />
                  )}
                  <span className="cs-filter__label">{t}</span>
                </button>
              ))}
            </div>

            <motion.div layout className="cs-list">
              <AnimatePresence mode="popLayout">
                {list.map((cs) => (
                  <CaseCard key={cs.id} cs={cs} />
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>

      <CtaBand title="Want results like these?" />
    </>
  );
};

export default CaseStudiesPage;
