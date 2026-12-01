import React from "react";
import { Helmet } from "react-helmet-async";
import { FaLinkedinIn } from "react-icons/fa6";
import { PageHero } from "../../components/Shared";
import { Reveal, Stagger, StaggerItem, Mark, Counter, Scribble } from "../../components/motion";
import CtaBand from "../../components/CtaBand";
import { STATS } from "../../data/site";
import "./AboutPage.scss";

const FOUNDERS = [
  {
    initials: "TP",
    name: "Tejesh Pichandi",
    role: "Co-founder & CEO",
    color: "var(--blue)",
    bio: "Tejesh leads product strategy, client relationships and technical direction. He has a background in enterprise software architecture and makes sure everything we build can grow from an MVP to thousands of users.",
    focus: ["Product strategy", "Architecture", "Client success"],
    linkedin: "https://www.linkedin.com/in/tejeshpichandi/",
  },
  {
    initials: "RS",
    name: "Rehman Sheriff",
    role: "Co-founder",
    color: "var(--green)",
    bio: "Rehman runs engineering and delivery. He sets the standards, processes and technology choices that shape how we build, and leads the teams working across healthcare, EdTech, logistics and D2C.",
    focus: ["Engineering leadership", "Full-stack", "Team building"],
    linkedin: "https://www.linkedin.com/company/hangoutech/",
  },
];

const VALUES = [
  {
    title: "Learn the work first",
    desc: "We spend time with your front desk, your drivers, your teachers. Then we write code.",
    color: "var(--red)",
  },
  {
    title: "Show, don't tell",
    desc: "A demo every two weeks. You'll never wait months to find out what we've been doing.",
    color: "var(--blue)",
  },
  {
    title: "Build what's needed",
    desc: "No extra abstractions, no feature bloat. The right tools for the stage you're at.",
    color: "var(--yellow)",
  },
  {
    title: "Stay after launch",
    desc: "We run our own products, so we know launch day is the start of the work, not the end.",
    color: "var(--green)",
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: "Started in Walajapet",
    desc: "Tejesh and Rehman start Hangoutech to build industry-focused software. The first web and mobile projects ship for healthcare and EdTech clients.",
  },
  {
    year: "2025",
    title: "Five industries, five countries",
    desc: "HMS, LMS and logistics platforms go live. Clients in the USA, UK, Australia and Canada join our clients across India.",
  },
  {
    year: "2026",
    title: "Our own products",
    desc: "Gaadi Tracker goes live for fleet owners and DostXpress gets ready for its beta. The team grows and each industry gets its own practice.",
  },
];

const PLACES = [
  { country: "India", note: "Home, and most of our clients" },
  { country: "USA", note: "North America" },
  { country: "UK", note: "Europe" },
  { country: "Australia", note: "APAC" },
  { country: "Canada", note: "North America" },
];

const AboutPage = () => (
  <>
    <Helmet>
      <title>About Hangoutech | A software studio from Tamil Nadu</title>
      <meta
        name="description"
        content="Hangoutech is a product-focused software studio from Walajapet, Tamil Nadu, founded in 2024 by Tejesh Pichandi and Rehman Sheriff. We build for healthcare, EdTech, logistics, agriculture and D2C brands."
      />
      <link rel="canonical" href="https://hangoutech.com/about" />
    </Helmet>

    <PageHero
      eyebrow="About us"
      title="A small studio from a small town, building for real work."
      lede="Hangoutech started in 2024 in Walajapet, Tamil Nadu. Today we build software for clinics, schools, fleets, farms and D2C brands across five countries, and we still believe the best software comes from people who understand the problem, not just the technology."
    />

    <section className="ab-stats">
      <div className="wrap ab-stats__row">
        {STATS.map((s) => (
          <div className="ab-stats__item" key={s.label}>
            <span className="ab-stats__num">
              <Counter value={s.value} />
            </span>
            <span className="ab-stats__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>

    {/* Story */}
    <section className="sec sec--white">
      <div className="wrap ab-story">
        <div>
          <Reveal as="p" className="eyebrow">Our story</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Built on one simple belief.
          </Reveal>
        </div>
        <div className="ab-story__body">
          <Reveal as="p" className="ab-story__big">
            The best software is built by people who <Mark>understand the problem</Mark>, not just the technology.
          </Reveal>
          <Reveal as="p">
            Most IT companies will build anything for anyone. We chose a different path: a few industries where we
            could go deep and learn how people actually work. A hospital doesn't need a generic CRM. It needs an HMS
            that maps to its OPD flow. A D2C brand doesn't need just a website. It needs a store that converts.
          </Reveal>
          <Reveal as="p">
            From Tamil Nadu, we now work with teams across India, the USA, the UK, Australia and Canada. We've also
            built two products of our own, Gaadi Tracker and DostXpress, because the fastest way to get better at building
            software is to run some yourself.
          </Reveal>
          <Reveal as="p" className="hand ab-story__aside">
            and no, we're not a body-shop :)
          </Reveal>
        </div>
      </div>
    </section>

    {/* Founders */}
    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">The founders</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            The two people you'll actually talk to.
          </Reveal>
        </div>
        <Stagger className="ab-founders" gap={0.12}>
          {FOUNDERS.map((f) => (
            <StaggerItem key={f.name} className="ab-founder" style={{ "--c": f.color }}>
              <div className="ab-founder__top">
                <span className="ab-founder__avatar">{f.initials}</span>
                <div>
                  <h3 className="ab-founder__name">{f.name}</h3>
                  <p className="ab-founder__role">{f.role}</p>
                </div>
              </div>
              <p className="ab-founder__bio">{f.bio}</p>
              <div className="chip-row">
                {f.focus.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="text-link ab-founder__link">
                <FaLinkedinIn aria-hidden="true" /> Connect on LinkedIn
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    {/* Values */}
    <section className="sec sec--ink">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">How we work</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Four habits we don't compromise on.
          </Reveal>
        </div>
        <Stagger className="ab-values" gap={0.08}>
          {VALUES.map((v) => (
            <StaggerItem key={v.title} className="ab-value" style={{ "--c": v.color }}>
              <span className="ab-value__bar" />
              <h3 className="ab-value__title">{v.title}</h3>
              <p>{v.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    {/* Timeline */}
    <section className="sec">
      <div className="wrap ab-time">
        <div>
          <Reveal as="p" className="eyebrow">Our journey</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            How we got here.
          </Reveal>
          <Scribble shape="squiggle" color="var(--yellow)" width={3} className="ab-time__squiggle" />
        </div>
        <ol className="ab-time__list">
          {TIMELINE.map((t, i) => (
            <Reveal as="li" key={t.year} className="ab-time__item" delay={i * 0.08}>
              <span className="ab-time__year">{t.year}</span>
              <div>
                <h3 className="ab-time__title">{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    {/* Places */}
    <section className="sec--tight sec--white ab-places">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Where our clients are</Reveal>
        <Stagger className="ab-places__row" gap={0.06}>
          {PLACES.map((p) => (
            <StaggerItem key={p.country} className="ab-places__item">
              <span className="ab-places__name">{p.country}</span>
              <span className="ab-places__note">{p.note}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    <CtaBand title="Want to work together?" />
  </>
);

export default AboutPage;
