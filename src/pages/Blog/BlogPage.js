import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "../../components/Shared";
import { Stagger, StaggerItem, Reveal } from "../../components/motion";
import { CONTACT } from "../../data/site";
import "./BlogPage.scss";

const DRAFTS = [
  { tag: "Healthcare", color: "var(--red)", title: "How to choose the right HMS for your hospital" },
  { tag: "EdTech", color: "var(--yellow)", title: "Building a live-class platform for 500+ concurrent students: the architecture decisions we made" },
  { tag: "Products", color: "#F06A1F", title: "What building Gaadi Tracker taught us about offline-first apps in India" },
  { tag: "Retail & D2C", color: "var(--plum)", title: "Why your D2C cart abandonment is above 70%, and how to fix it" },
  { tag: "Healthcare", color: "var(--red)", title: "Patient portal or HMS: which does your clinic need first?" },
  { tag: "Products", color: "#2F4BA8", title: "Designing trust: KYC and OTP handovers in DostXpress" },
  { tag: "Logistics", color: "var(--blue)", title: "GPS hardware vs SaaS: what Indian fleet operators should know" },
];

const BlogPage = () => (
  <>
    <Helmet>
      <title>Journal | Hangoutech</title>
      <meta
        name="description"
        content="Notes from building industry-specific software and our own products: guides for healthcare, EdTech, logistics and D2C operators and founders."
      />
      <link rel="canonical" href="https://hangoutech.com/blog" />
    </Helmet>

    <PageHero
      eyebrow="Journal"
      title="Notes from the workbench."
      lede="Practical write-ups from real projects and from running our own products. Written for operators and founders, not for search engines."
      note="first posts are being written right now"
    />

    <section className="sec--tight">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">In draft</Reveal>
        <Stagger as="ul" className="jr__list" gap={0.06}>
          {DRAFTS.map((d) => (
            <StaggerItem as="li" key={d.title} className="jr__item" style={{ "--c": d.color }}>
              <span className="jr__tag">
                <span className="jr__dot" />
                {d.tag}
              </span>
              <h2 className="jr__title">{d.title}</h2>
              <span className="jr__state hand">drafting…</span>
            </StaggerItem>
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

export default BlogPage;
