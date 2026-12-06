import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "../../components/Shared";
import { Stagger, Reveal } from "../../components/motion";
import { CONTACT, INDUSTRIES } from "../../data/site";
import { POSTS } from "../../data/blog";
import { PostRow } from "./BlogPost";
import "./BlogPage.scss";

// The clinic queue guide is pinned on top; its series sits inside Healthcare like any other post.
const FEATURED = POSTS.find((p) => p.series === "clinic-queue");

const BlogPage = () => {
  const [filter, setFilter] = useState("all");
  const showFeatured = FEATURED && (filter === "all" || filter === FEATURED.industry);
  const shown = POSTS.filter((p) => (filter === "all" || p.industry === filter) && !(showFeatured && p === FEATURED));

  return (
    <>
      <Helmet>
        <title>Journal | Hangoutech</title>
        <meta
          name="description"
          content="Plain-English guides for clinics, coaching centres, fleet owners, D2C brands and FPOs: clinic queues, fees, fleet costs, cart abandonment and more."
        />
        <link rel="canonical" href="https://hangoutech.com/blog" />
      </Helmet>

      <PageHero
        eyebrow="Journal"
        title="Notes from the workbench."
        lede="Short, practical guides from real projects and from running our own products. Written for operators and founders, not for search engines."
        note={`${POSTS.length} posts across ${INDUSTRIES.length} industries`}
      />

      <section className="sec--tight">
        <div className="wrap">
          <Reveal as="h2" className="display-3">Browse by industry</Reveal>
          <div className="chip-row jr__filters" role="group" aria-label="Filter posts by industry">
            {[{ key: "all", title: "All" }, ...INDUSTRIES].map((i) => (
              <button
                key={i.key}
                type="button"
                className={`chip jr__filter ${filter === i.key ? "is-on" : ""}`}
                aria-pressed={filter === i.key}
                onClick={() => setFilter(i.key)}
                style={i.color ? { "--c": i.color } : undefined}
              >
                {i.color && <span className="jr__dot" />}
                {i.title}
              </button>
            ))}
          </div>

          {showFeatured && (
            <Reveal className="jr__feature" style={{ "--c": FEATURED.color }}>
              <span className="jr__tag">
                <span className="jr__dot" />
                Start here · {FEATURED.tag} · {FEATURED.readMins} min read
              </span>
              <Link to={FEATURED.path} className="jr__link">
                <h3 className="jr__feature-title">{FEATURED.title}</h3>
                <p className="jr__hook">{FEATURED.hook}</p>
              </Link>
              <Link to={FEATURED.path} className="text-link">
                Read the guide <FiArrowRight aria-hidden="true" />
              </Link>
            </Reveal>
          )}

          <Stagger as="ul" className="jr__list" gap={0.04} key={filter}>
            {shown.map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
          </Stagger>

          <Reveal className="jr__ask">
            <h2 className="display-3">Want us to write about something?</h2>
            <p className="lede">
              If there's a question you keep asking about software for your industry, send it over. The best posts start
              as real questions.
            </p>
            <div className="btn-row">
              <a href={`mailto:${CONTACT.email}?subject=Journal topic idea`} className="btn">
                Suggest a topic <FiArrowRight aria-hidden="true" />
              </a>
              <Link to="/case-studies" className="btn btn--ghost">
                Read our case studies
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
