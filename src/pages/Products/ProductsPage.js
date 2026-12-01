import React from "react";
import { Helmet } from "react-helmet-async";
import { FiArrowUpRight } from "react-icons/fi";
import { PageHero } from "../../components/Shared";
import { Reveal, Stagger, StaggerItem } from "../../components/motion";
import { GaadiMock, DostMock } from "../../components/Mocks";
import CtaBand from "../../components/CtaBand";
import { PRODUCTS } from "../../data/site";
import "./ProductsPage.scss";

const ProductsPage = () => (
  <>
    <Helmet>
      <title>Our products: Gaadi Tracker and DostXpress | Hangoutech</title>
      <meta
        name="description"
        content="Hangoutech builds and runs its own products: Gaadi Tracker, a fleet and driver-hisab app for Indian vehicle owners, and DostXpress, peer-to-peer intercity delivery with verified travellers."
      />
      <link rel="canonical" href="https://hangoutech.com/products" />
    </Helmet>

    <PageHero
      eyebrow="Our products"
      title="Alongside client work, we build our own."
      lede="Building software for clients is what we do. We also build and run two products of our own, made by the same team that builds yours. They teach us what breaks at 2 a.m., what users ignore and what keeps people coming back, and all of that goes back into client work."
      note="we use what we learn here on every client project"
    />

    {PRODUCTS.map((p, idx) => (
      <section key={p.key} className={`pdp ${idx % 2 ? "pdp--alt" : ""}`} style={{ "--acc": p.accent }}>
        <div className="wrap pdp__grid">
          <Reveal className="pdp__stage">
            <div className="pdp__blob" />
            {p.key === "gaadi" ? <GaadiMock className="pdp__mock" /> : <DostMock className="pdp__mock" />}
            <span className="hand pdp__scrawl">{p.key === "gaadi" ? "owner's view, end of day" : "the OTP handover"}</span>
          </Reveal>

          <div className="pdp__copy">
            <Reveal className="pdp__meta">
              <span className="pdp__status">{p.status}</span>
              <span>{p.platform}</span>
            </Reveal>
            <Reveal as="h2" className="display-2 pdp__name" delay={0.05}>
              {p.name}
            </Reveal>
            <Reveal as="p" className="pdp__tag hand" delay={0.08}>
              {p.tagline}
            </Reveal>
            <Reveal as="p" className="lede pdp__sum" delay={0.1}>
              {p.summary}
            </Reveal>

            <Reveal className="pdp__for" delay={0.12}>
              <span className="eyebrow">Made for</span>
              <span>{p.audience}</span>
            </Reveal>

            <Stagger as="ul" className="pdp__feats" gap={0.05}>
              {p.features.map((f) => (
                <StaggerItem as="li" key={f}>
                  {f}
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal className="pdp__lesson">
              <span className="eyebrow">What it taught us</span>
              <p>{p.lesson}</p>
            </Reveal>

            <Reveal>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn pdp__btn">
                Visit {p.domain} <FiArrowUpRight aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    ))}

    <CtaBand
      title="Have a product idea of your own?"
      sub="We've taken two from a notebook sketch to real users. Tell us yours and we'll help you find the smallest version worth building first."
      note="MVPs usually take 6 to 12 weeks"
    />
  </>
);

export default ProductsPage;
