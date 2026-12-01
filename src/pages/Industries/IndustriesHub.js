import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import { PageHero } from "../../components/Shared";
import { Reveal } from "../../components/motion";
import CtaBand from "../../components/CtaBand";
import { INDUSTRIES } from "../../data/site";
import "./IndustriesHub.scss";

const IndustriesHub = () => (
  <>
    <Helmet>
      <title>Industries we build for | Hangoutech</title>
      <meta
        name="description"
        content="Hangoutech builds industry-specific software for healthcare, EdTech, logistics, retail & D2C and agriculture: HMS, LMS, fleet management, storefronts and farmer apps."
      />
      <link rel="canonical" href="https://hangoutech.com/industries" />
    </Helmet>

    <PageHero
      eyebrow="Industries"
      title="We go deep, not wide."
      lede="Most software companies build anything for anyone. We stick with five industries, so we already know your workflows, your compliance needs and your users before the first meeting."
      note="pick yours to see what we build"
    />

    <section className="hub sec--tight">
      <div className="wrap hub__list">
        {INDUSTRIES.map((ind, i) => (
          <Reveal key={ind.key} delay={0.04 * i}>
            <Link to={ind.path} className="hub__card" style={{ "--c": ind.color }}>
              <div className="hub__left">
                <span className="hub__swatch" aria-hidden="true" />
                <h2 className="display-2 hub__title">{ind.title}</h2>
                <p className="hub__tagline">{ind.tagline}</p>
              </div>
              <div className="hub__right">
                <p className="hub__desc">{ind.desc}</p>
                <div className="chip-row">
                  {ind.apps.map((a) => (
                    <span key={a} className="chip">
                      {a}
                    </span>
                  ))}
                </div>
                <p className="hub__for">
                  <span className="eyebrow">For</span> {ind.markets.join(" · ")}
                </p>
              </div>
              <span className="hub__go" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>

    <CtaBand
      title="Not on the list? Still worth a chat."
      sub="If your problem looks like one of these (bookings, dispatch, payments, field teams), we've probably solved a close cousin of it already."
    />
  </>
);

export default IndustriesHub;
