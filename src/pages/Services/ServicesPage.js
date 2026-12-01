import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { PageHero } from "../../components/Shared";
import { Reveal, Stagger, StaggerItem } from "../../components/motion";
import CtaBand from "../../components/CtaBand";
import { SERVICES, ENGAGEMENTS, PROCESS, INDUSTRIES } from "../../data/site";
import "./ServicesPage.scss";

const COLORS = ["var(--blue)", "var(--red)", "var(--yellow)", "var(--green)", "var(--plum)", "var(--blue)", "var(--red)", "var(--green)"];

const ServicesPage = () => (
  <>
    <Helmet>
      <title>Services | Mobile, web, design, AI & cloud | Hangoutech</title>
      <meta
        name="description"
        content="Hangoutech services: mobile apps, web applications, AI agents & workflow automation, custom ERP, AI-powered IoT, UI/UX design, cloud & DevOps, and post-launch support. Fixed-scope projects, dedicated teams or retainers."
      />
      <link rel="canonical" href="https://hangoutech.com/services" />
    </Helmet>

    <PageHero
      eyebrow="Services"
      title="Everything it takes to ship great software."
      lede="Apps, AI agents, ERPs, IoT, design, cloud and support under one roof. Bring us an idea, a half-built product or an old system that needs replacing. We'll take it from there."
      note="hire us for one piece, or the whole build"
    >
      <div className="btn-row">
        <Link to="/contact" className="btn">
          Discuss your project <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/case-studies" className="btn btn--ghost">
          See our work
        </Link>
      </div>
    </PageHero>

    <section className="sec--tight">
      <div className="wrap">
        <ol className="srv__list">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.slug} className="srv" id={s.slug} style={{ "--c": COLORS[i] }}>
              <div className="srv__head">
                <span className="srv__n" aria-hidden="true" />
                <h2 className="display-3 srv__title">{s.title}</h2>
                {s.tag && <span className="srv__tag">{s.tag}</span>}
              </div>
              <p className="srv__desc">{s.desc}</p>
              <ul className="srv__points">
                {s.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    <section className="sec sec--white">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">Ways to work with us</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Pick the setup that fits your stage.
          </Reveal>
        </div>
        <Stagger className="srv__eng" gap={0.08}>
          {ENGAGEMENTS.map((e) => (
            <StaggerItem key={e.title} className="srv__eng-card">
              <h3 className="srv__eng-title">{e.title}</h3>
              <p>{e.desc}</p>
              <span className="hand srv__eng-note">{e.note}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    <section className="sec sec--ink">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">How a project runs</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Working software every two weeks.
          </Reveal>
        </div>
        <Stagger as="ol" className="srv__steps" gap={0.1}>
          {PROCESS.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="srv__step">
              <span className="srv__step-n">{i + 1}</span>
              <span className="srv__step-time">{p.time}</span>
              <h3 className="srv__step-title">{p.title}</h3>
              <p>{p.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">Industries</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Services shaped around your industry.
          </Reveal>
        </div>
        <Stagger className="srv__inds" gap={0.05}>
          {INDUSTRIES.map((ind) => (
            <StaggerItem key={ind.key}>
              <Link to={ind.path} className="srv__ind" style={{ "--c": ind.color }}>
                <span className="srv__ind-dot" />
                <span className="srv__ind-name">{ind.title}</span>
                <span className="srv__ind-tag">{ind.tagline}</span>
                <FiArrowUpRight className="srv__ind-go" aria-hidden="true" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    <CtaBand />
  </>
);

export default ServicesPage;
