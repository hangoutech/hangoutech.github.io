import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "../components/Shared";

const NotFound = () => (
  <>
    <Helmet>
      <title>Page not found | Hangoutech</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <PageHero
      eyebrow="404"
      title="This page took a wrong turn."
      lede="The link may be old, or the page has moved. Try one of these instead."
      note="even our GPS apps get this sometimes"
    >
      <div className="btn-row" style={{ paddingBottom: 80 }}>
        <Link to="/" className="btn">
          Go to the homepage <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/case-studies" className="btn btn--ghost">
          See our work
        </Link>
        <Link to="/contact" className="btn btn--ghost">
          Contact us
        </Link>
      </div>
    </PageHero>
  </>
);

export default NotFound;
