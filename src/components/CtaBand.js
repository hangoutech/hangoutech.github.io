import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Reveal, Scribble } from "./motion";
import { CONTACT } from "../data/site";
import "./CtaBand.scss";

const CtaBand = ({
  title = "Tell us what's slowing your team down.",
  sub = "Book a free 30-minute call. No pitch deck, no pressure. We'll tell you honestly whether software is the answer, and what it would take.",
  note = "a real person replies, usually the same day",
  button = "Book a free call",
  to = "/contact",
}) => (
  <section className="cta sec--tight">
    <div className="wrap">
      <Reveal className="cta__card">
        <div className="cta__dots" aria-hidden="true">
          <span style={{ background: "var(--red)" }} />
          <span style={{ background: "var(--blue)" }} />
          <span style={{ background: "var(--yellow)" }} />
          <span style={{ background: "var(--green)" }} />
        </div>
        <h2 className="display-2 cta__title">{title}</h2>
        <p className="lede cta__sub">{sub}</p>
        <div className="btn-row cta__actions">
          <Link to={to} className="btn btn--light">
            {button} <FiArrowRight aria-hidden="true" />
          </Link>
          <a href={`mailto:${CONTACT.email}`} className="btn btn--ghost-light">
            {CONTACT.email}
          </a>
        </div>
        <div className="cta__note">
          <Scribble shape="arrowLeft" color="var(--yellow)" width={2} className="cta__arrow" />
          <span className="hand">{note}</span>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CtaBand;
