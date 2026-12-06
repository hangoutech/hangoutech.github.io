import React from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import { PageHero, AccordionItem } from "../../components/Shared";
import { Reveal, Stagger, StaggerItem } from "../../components/motion";
import { GaadiMock } from "../../components/Mocks";
import CtaBand from "../../components/CtaBand";
import NotFound from "../NotFound";
import { PostRow } from "../Blog/BlogPost";
import { postsForIndustry } from "../../data/blog";
import healthcare from "../../data/industries/healthcare";
import edtech from "../../data/industries/edtech";
import logistics from "../../data/industries/logistics";
import retail from "../../data/industries/retail-d2c";
import agriculture from "../../data/industries/agriculture";
import "../Blog/BlogPage.scss";
import "./IndustryPage.scss";

const DATA = { healthcare, edtech, logistics, "retail-d2c": retail, agriculture };

const IndustryPage = () => {
  const { slug } = useParams();
  const data = DATA[slug];
  if (!data) return <NotFound />;

  // Series posts sort first, so the healthcare page leads with the clinic queue guide.
  const posts = postsForIndustry(slug).slice(0, 4);

  const { meta, hero, painPoints, appTypes, segments, services, techStack, process: steps, faqs, accentColor } = data;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="ind" style={{ "--acc": accentColor }}>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.keywords && <meta name="keywords" content={meta.keywords} />}
        <link rel="canonical" href={meta.canonical} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <PageHero eyebrow={hero.badge} title={hero.h1} lede={hero.sub} accent={accentColor}>
        <div className="btn-row">
          <Link to="/contact" className="btn ind__btn">
            {hero.ctaText || "Book a free consultation"} <FiArrowRight aria-hidden="true" />
          </Link>
          <a href="#problems" className="btn btn--ghost">
            The problems we solve
          </a>
        </div>
        {hero.pills?.length > 0 && (
          <div className="chip-row ind__pills">
            {hero.pills.map((p) => (
              <span className="chip" key={p}>
                <span className="ind__dot" /> {p}
              </span>
            ))}
          </div>
        )}
      </PageHero>

      {/* Problems */}
      <section className="sec sec--white" id="problems">
        <div className="wrap ind__split">
          <div className="ind__sticky">
            <Reveal as="p" className="eyebrow">The problem</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              {painPoints.heading}
            </Reveal>
            {painPoints.sub && (
              <Reveal as="p" className="lede ind__sub" delay={0.1}>
                {painPoints.sub}
              </Reveal>
            )}
          </div>
          <Stagger as="ul" className="ind__pains" gap={0.07}>
            {painPoints.items.map((item) => (
              <StaggerItem as="li" key={item} className="ind__pain">
                {item}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* What we build */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <Reveal as="p" className="eyebrow">What we build</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              {appTypes.heading}
            </Reveal>
            {appTypes.sub && (
              <Reveal as="p" className="lede" delay={0.1}>
                {appTypes.sub}
              </Reveal>
            )}
          </div>
          <Stagger className="ind__apps" gap={0.04}>
            {appTypes.items.map((it) => (
              <StaggerItem key={it.title} className="ind__app">
                <h3 className="ind__app-title">{it.title}</h3>
                <p className="ind__app-desc">{it.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {slug === "logistics" && (
        <section className="sec--tight">
          <div className="wrap">
            <Reveal className="ind__own">
              <GaadiMock className="ind__own-mock" />
              <div>
                <p className="eyebrow">We run one of these ourselves</p>
                <h2 className="display-3 ind__own-title">Gaadi Tracker is our own fleet and driver-hisab app.</h2>
                <p className="lede">
                  Offline-first driver apps, odometer checks and vernacular UI aren't theory for us. We ship and support
                  them every day for real fleet owners.
                </p>
                <Link to="/products" className="text-link ind__own-link">
                  See our products <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Segments */}
      {segments?.length > 0 && (
        <section className="sec sec--white">
          <div className="wrap">
            <div className="sec-head">
              <Reveal as="p" className="eyebrow">Who we build for</Reveal>
              <Reveal as="h2" className="display-2" delay={0.05}>
                The teams we work with
              </Reveal>
            </div>
            <Stagger className="ind__segs" gap={0.08}>
              {segments.map((seg) => (
                <StaggerItem key={seg.title} className="ind__seg">
                  <span className="ind__seg-icon">{seg.icon}</span>
                  <h3 className="ind__seg-title">{seg.title}</h3>
                  <div className="chip-row">
                    {seg.examples.map((ex) => (
                      <span key={ex} className="chip">
                        {ex}
                      </span>
                    ))}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* Services + stack */}
      <section className="sec">
        <div className="wrap ind__split">
          <div>
            <Reveal as="p" className="eyebrow">What's included</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              The full build, start to finish.
            </Reveal>
            <Stagger as="ul" className="ind__svcs" gap={0.06}>
              {services.map((s) => (
                <StaggerItem as="li" key={s.text} className="ind__svc">
                  <span className="ind__svc-icon">{s.icon}</span>
                  {s.text}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="ind__stack" delay={0.1}>
            <p className="eyebrow">Typical stack</p>
            <dl>
              {techStack.map((row) => (
                <div key={row.layer} className="ind__stack-row">
                  <dt>{row.layer}</dt>
                  <dd>{row.tech}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="sec sec--ink">
        <div className="wrap">
          <div className="sec-head">
            <Reveal as="p" className="eyebrow">How we work</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              Four steps, no surprises.
            </Reveal>
          </div>
          <Stagger as="ol" className="ind__steps" gap={0.1}>
            {steps.map((p, i) => (
              <StaggerItem as="li" key={p.title} className="ind__step">
                <span className="ind__step-n">{i + 1}</span>
                <h3 className="ind__step-title">{p.title}</h3>
                <p>{p.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap ind__split">
          <div>
            <Reveal as="p" className="eyebrow">Questions</Reveal>
            <Reveal as="h2" className="display-2" delay={0.05}>
              Things people ask us.
            </Reveal>
            <Reveal as="p" className="hand ind__faq-note" delay={0.1}>
              don't see yours? just ask, we're friendly
            </Reveal>
          </div>
          <Reveal className="ind__faqs">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} q={f.q} defaultOpen={i === 0}>
                {f.a}
              </AccordionItem>
            ))}
          </Reveal>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="sec--tight">
          <div className="wrap">
            <div className="sec-head">
              <Reveal as="p" className="eyebrow">From the journal</Reveal>
              <Reveal as="h2" className="display-2" delay={0.05}>
                Short guides, written from real projects.
              </Reveal>
            </div>
            <Stagger as="ul" className="jr__list" gap={0.06}>
              {posts.map((p) => (
                <PostRow key={p.slug} post={p} />
              ))}
            </Stagger>
            <Reveal className="ind__journal-more">
              <Link to="/blog" className="text-link">
                All journal posts <FiArrowRight aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand title="Ready when you are. Let's talk." />
    </div>
  );
};

export default IndustryPage;
