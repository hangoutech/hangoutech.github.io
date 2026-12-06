import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import {
  Reveal,
  Stagger,
  StaggerItem,
  SplitWords,
  Mark,
  Scribble,
  Counter,
  Rotator,
  useTilt,
  EASE,
} from "../../components/motion";
import { GaadiMock, DostMock, ClinicMock, StoreMock, AgentMock, ErpMock, IotMock } from "../../components/Mocks";
import CtaBand from "../../components/CtaBand";
import { PostRow } from "../Blog/BlogPost";
import { POSTS } from "../../data/blog";
import {
  CLIENTS,
  STATS,
  INDUSTRIES,
  SERVICES,
  PROCESS,
  HIGHLIGHTS,
  PRODUCTS,
} from "../../data/site";
import "../Blog/BlogPage.scss";
import "./HomePage.scss";

/* ── Hero ───────────────────────────────── */

const HERO_WHAT = ["digital products", "AI agents", "automations", "custom ERPs", "IoT systems"];
const HERO_WHO = ["healthcare", "EdTech", "D2C", "logistics", "agritech"];

const Hero = () => {
  const [tiltRef, tilt] = useTilt(14);
  const [paused, setPaused] = React.useState(false);
  return (
    <section className="hero">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Software development company · Tamil Nadu, India
          </motion.p>

          <h1
            className="display-1 hero__title"
            aria-label="We build digital products for growing brands."
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <span className="hero__line" aria-hidden="true">
              <SplitWords text="We build" delay={0.15} />
            </span>
            <motion.span
              className="hero__line"
              aria-hidden="true"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            >
              <Mark inView={false} delay={0.9}>
                <Rotator words={HERO_WHAT} final="digital products" paused={paused} />
              </Mark>
            </motion.span>
            <motion.span
              className="hero__line hero__for"
              aria-hidden="true"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            >
              for <Rotator words={HERO_WHO} final="growing" start={1100} paused={paused} className="hero__who" /> brands.
            </motion.span>
          </h1>

          <motion.p
            className="lede hero__lede"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
          >
            <strong>You run the business. We run the tech.</strong> Apps, AI agents, workflow automation, custom ERP
            and IoT, plus the 2 a.m. bug. We design, build, run and support it all, for growing brands in India
            and around the world.
          </motion.p>

          <motion.div
            className="btn-row hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
          >
            <Link to="/contact" className="btn">
              Book a free call <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/case-studies" className="btn btn--ghost">
              See our work
            </Link>
          </motion.div>

          <motion.div
            className="hero__inds"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
          >
            <span className="hero__inds-label">Industries we serve</span>
            <ul className="hero__inds-list">
              {INDUSTRIES.map((ind) => (
                <li key={ind.key}>
                  <Link to={ind.path} className="hero__ind" style={{ "--c": ind.color }}>
                    <span className="hero__ind-dot" aria-hidden="true" />
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="hero__desk" ref={tiltRef}>
          <motion.div
            className="hero__card hero__card--a"
            initial={{ opacity: 0, y: 40, rotate: -9 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1, ease: EASE, delay: 0.55 }}
            style={{ x: tilt.x * -0.6, translateY: tilt.y * -0.6 }}
          >
            <AgentMock />
          </motion.div>
          <motion.div
            className="hero__card hero__card--b"
            initial={{ opacity: 0, y: 40, rotate: 7 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            style={{ x: tilt.x, translateY: tilt.y }}
          >
            <StoreMock />
          </motion.div>
          <motion.div
            className="hero__card hero__card--c"
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
            style={{ x: tilt.x * 1.5, translateY: tilt.y * 1.5 }}
          >
            <ClinicMock />
          </motion.div>

          <motion.div
            className="hero__note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
          >
            <span className="hand">the kind of screens we build for clients</span>
            <Scribble shape="arrowUp" color="var(--ink)" width={2} delay={1.7} inView={false} className="hero__note-arrow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ── Stats + logos ───────────────────────── */

const Proof = () => (
  <section className="proof">
    <div className="wrap">
      <Stagger className="proof__stats" gap={0.1}>
        {STATS.map((s) => (
          <StaggerItem key={s.label} className="proof__stat">
            <span className="proof__num">
              <Counter value={s.value} />
            </span>
            <span className="proof__label">{s.label}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
    <div className="marquee" aria-label="Some of the teams we've worked with">
      <div className="marquee__track">
        {[...CLIENTS, ...CLIENTS].map((c, i) => (
          <div className="marquee__item" key={i} aria-hidden={i >= CLIENTS.length}>
            <img src={c.logo} alt={i < CLIENTS.length ? c.name : ""} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Own products (secondary) ───────────── */

const Products = () => (
  <section className="sec prods">
    <div className="wrap">
      <div className="prods__box">
        <div className="prods__intro">
          <Reveal as="p" className="eyebrow">Also from our studio</Reveal>
          <Reveal as="h2" className="display-3 prods__title" delay={0.05}>
            We build our own products too.
          </Reveal>
          <Reveal as="p" className="prods__lede" delay={0.1}>
            Alongside client work, we build and run two products of our own. What we learn from them, like offline
            sync and trust design, goes straight into the software we build for you.
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/products" className="text-link prods__more">
              About our products <FiArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="prods__grid">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.key} delay={0.08 + i * 0.1}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className={`prod prod--${p.key}`} style={{ "--acc": p.accent }}>
                <div className="prod__stage">
                  <div className="prod__glow" />
                  {p.key === "gaadi" ? <GaadiMock className="prod__mock" /> : <DostMock className="prod__mock" />}
                </div>
                <div className="prod__body">
                  <div className="prod__meta">
                    <span className="prod__status">{p.status}</span>
                    <span>{p.platform}</span>
                  </div>
                  <h3 className="prod__name">
                    {p.name} <FiArrowUpRight aria-hidden="true" />
                  </h3>
                  <p className="prod__tag">{p.tagline}</p>
                  <p className="prod__sum">{p.audience}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ── AI, ERP & IoT showcase ─────────────── */

const SHOWCASE = [
  {
    slug: "ai",
    eyebrow: "AI agents & workflow automation",
    title: "An assistant that never sleeps.",
    desc: "We build AI agents that reply to leads on WhatsApp, qualify them, update your CRM and book the call, around the clock, in English, Tamil or Hindi.",
    mock: <AgentMock />,
    color: "var(--blue)",
  },
  {
    slug: "erp",
    eyebrow: "Custom ERP",
    title: "One system instead of ten spreadsheets.",
    desc: "Inventory, GST billing, payroll and CRM built around how you already work, in rupees, pounds or dollars. Start with the module that hurts most.",
    mock: <ErpMock />,
    color: "var(--green)",
  },
  {
    slug: "iot",
    eyebrow: "IoT with AI",
    title: "Machines that tell you before they break.",
    desc: "Sensors, GPS and machine data on one live dashboard, with AI that predicts failures and alerts the right person.",
    mock: <IotMock />,
    color: "var(--red)",
  },
];

const Showcase = () => (
  <section className="sec sec--white show">
    <div className="wrap">
      <div className="sec-head sec-head--split">
        <div>
          <Reveal as="p" className="eyebrow">What's new at Hangoutech</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Smarter software, not just <Mark>more software.</Mark>
          </Reveal>
        </div>
        <Reveal as="p" className="lede" delay={0.1}>
          AI agents, custom ERPs and connected devices are now some of the most requested things we build. Here's
          what they look like in practice.
        </Reveal>
      </div>
      <div className="show__list">
        {SHOWCASE.map((it, i) => (
          <Reveal key={it.slug} className={`show__row ${i % 2 ? "show__row--flip" : ""}`} style={{ "--c": it.color }}>
            <div className="show__stage">{it.mock}</div>
            <div className="show__copy">
              <p className="eyebrow">{it.eyebrow}</p>
              <h3 className="display-3 show__title">{it.title}</h3>
              <p className="show__desc">{it.desc}</p>
              <Link to={`/services#${it.slug}`} className="text-link">
                How we build it <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ── Industries ─────────────────────────── */

const Industries = () => (
  <section className="sec inds">
    <div className="wrap">
      <div className="sec-head sec-head--split">
        <div>
          <Reveal as="p" className="eyebrow">Who we build for</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Five industries.
            <br />
            Learned from the inside.
          </Reveal>
        </div>
        <Reveal as="p" className="lede" delay={0.1}>
          A clinic doesn't need a generic CRM. It needs an OPD queue that matches how its front desk already works. We
          stay with a few industries so we can learn each one properly.
        </Reveal>
      </div>

      <Stagger as="ul" className="inds__list" gap={0.07}>
        {INDUSTRIES.map((ind) => (
          <StaggerItem as="li" key={ind.key} className="inds__row" style={{ "--c": ind.color }}>
            <Link to={ind.path} className="inds__link">
              <span className="inds__swatch" aria-hidden="true" />
              <span className="inds__name">{ind.title}</span>
              <span className="inds__desc">{ind.tagline}</span>
              <span className="inds__go" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);

/* ── Services ───────────────────────────── */

const Services = () => (
  <section className="sec sec--ink svcs" id="services">
    <div className="wrap">
      <div className="sec-head sec-head--split">
        <div>
          <Reveal as="p" className="eyebrow">What we do</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            One team, from first sketch to{" "}
            <span className="svcs__u">
              the thousandth user.
              <Scribble shape="underline" color="var(--yellow)" width={3} className="svcs__line" delay={0.5} />
            </span>
          </Reveal>
        </div>
        <Reveal as="p" className="lede" delay={0.1}>
          Hire us for one piece or the whole build. Every project gets designers, engineers and a founder who stays
          involved from kickoff to launch.
        </Reveal>
      </div>
      <Stagger className="svcs__grid" gap={0.06}>
        {SERVICES.map((s, i) => (
          <StaggerItem key={s.slug} className="svc">
            <span className="svc__top">
              <span className="svc__dot" style={{ background: SVC_COLORS[i % SVC_COLORS.length] }} />
              {s.tag && <span className="svc__tag">{s.tag}</span>}
            </span>
            <h3 className="svc__title">{s.title}</h3>
            <p className="svc__desc">{s.desc}</p>
            <ul className="svc__points">
              {s.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="svcs__more">
        <Link to="/services" className="btn btn--light">
          Explore our services <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/tech-stack" className="btn btn--ghost-light">
          Our tech stack
        </Link>
      </Reveal>
    </div>
  </section>
);

const SVC_COLORS = ["var(--blue)", "var(--red)", "var(--yellow)", "var(--green)", "var(--plum)", "var(--blue)", "var(--red)", "var(--green)"];

/* ── Process ────────────────────────────── */

const Process = () => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="sec sec--white proc" ref={ref}>
      <div className="wrap">
        <div className="sec-head sec-head--split">
          <div>
            <Reveal as="p" className="eyebrow">How a project runs</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              No disappearing for six months.
            </Reveal>
          </div>
          <Reveal as="p" className="lede" delay={0.1}>
            You'll see working software every two weeks, and you'll always know who's building it.
          </Reveal>
        </div>

        <div className="proc__rail" aria-hidden="true">
          <motion.span style={{ scaleX }} />
        </div>
        <Stagger as="ol" className="proc__steps" gap={0.12}>
          {PROCESS.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="proc__step">
              <span className="proc__n">{i + 1}</span>
              <span className="proc__time">{p.time}</span>
              <h3 className="proc__title">{p.title}</h3>
              <p className="proc__desc">{p.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

/* ── Results ────────────────────────────── */

const Results = () => (
  <section className="sec res">
    <div className="wrap">
      <div className="sec-head sec-head--split">
        <div>
          <Reveal as="p" className="eyebrow">Selected work</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Judged by what changed afterwards.
          </Reveal>
        </div>
        <Reveal className="res__cta" delay={0.1}>
          <Link to="/case-studies" className="btn btn--ghost">
            All case studies <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <Stagger className="res__grid" gap={0.1}>
        {HIGHLIGHTS.map((h) => (
          <StaggerItem key={h.title} className="res__card" style={{ "--c": h.color }}>
            <span className="res__tag">{h.tag}</span>
            <span className="res__num">
              <Counter value={h.value} />
            </span>
            <span className="res__label">{h.label}</span>
            <p className="res__title">{h.title}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);

/* ── From the journal ───────────────────── */

// The clinic queue guide, then the first post from two other industries.
const JOURNAL = POSTS.reduce((picked, p) => {
  if (picked.length < 3 && !picked.some((q) => q.industry === p.industry)) picked.push(p);
  return picked;
}, []);

const Journal = () => (
  <section className="sec--tight jrnl">
    <div className="wrap">
      <div className="sec-head sec-head--split">
        <div>
          <Reveal as="p" className="eyebrow">From the journal</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Short guides, written from real projects.
          </Reveal>
        </div>
        <Reveal className="res__cta" delay={0.1}>
          <Link to="/blog" className="btn btn--ghost">
            All posts <FiArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <Stagger as="ul" className="jr__list" gap={0.06}>
        {JOURNAL.map((p) => (
          <PostRow key={p.slug} post={p} />
        ))}
      </Stagger>
    </div>
  </section>
);

/* ── Founders' note ─────────────────────── */

const Note = () => (
  <section className="sec note">
    <div className="wrap">
      <Reveal className="note__paper">
        <p className="eyebrow">A note from the founders</p>
        <blockquote className="note__body">
          <p>
            We started Hangoutech in 2024 in Walajapet, a small town most people pass through on the way to Chennai or
            Bengaluru. We had one rule: <Mark>understand the work before writing the code.</Mark>
          </p>
          <p>
            That's still how we work. We visit the clinic before designing the queue. We ride along with the driver
            before building the driver app. Then we stay and keep improving it after launch.
          </p>
        </blockquote>
        <div className="note__sign">
          <span className="hand note__names">Tejesh &amp; Rehman</span>
          <span className="note__role">Co-founders, Hangoutech</span>
        </div>
        <Link to="/about" className="text-link note__link">
          Read our story <FiArrowUpRight aria-hidden="true" />
        </Link>
      </Reveal>
    </div>
  </section>
);

const HomePage = () => (
  <>
    <Helmet>
      <title>Hangoutech | Digital products, AI agents & automation for growing brands</title>
      <meta
        name="description"
        content="Hangoutech is a software development company in Tamil Nadu, India. We design and build mobile apps, web platforms, AI agents, custom ERP and AI-powered IoT for growing businesses."
      />
      <link rel="canonical" href="https://hangoutech.com/" />
    </Helmet>
    <Hero />
    <Proof />
    <Services />
    <Showcase />
    <Industries />
    <Process />
    <Results />
    <Journal />
    <Products />
    <Note />
    <CtaBand />
  </>
);

export default HomePage;
