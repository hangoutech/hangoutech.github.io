import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { Wordmark } from "./Header";
import { CONTACT, INDUSTRIES, PRODUCTS } from "../data/site";
import "./Footer.scss";

const Footer = () => (
  <footer className="ftr">
    <div className="wrap">
      <div className="ftr__top">
        <div className="ftr__brand">
          <Wordmark light />
          <p className="ftr__blurb">
            A software development company from Walajapet, Tamil Nadu. We design and build mobile apps, web
            platforms and custom software for growing businesses.
          </p>
          <p className="hand ftr__sign">made with filter coffee in Tamil Nadu ☕</p>
        </div>

        <div className="ftr__cols">
          <div>
            <h3 className="ftr__h">Industries</h3>
            {INDUSTRIES.map((i) => (
              <Link key={i.key} to={i.path} className="ftr__a">
                {i.title}
              </Link>
            ))}
          </div>
          <div>
            <h3 className="ftr__h">Company</h3>
            <Link to="/services" className="ftr__a">Services</Link>
            <Link to="/case-studies" className="ftr__a">Our work</Link>
            <Link to="/about" className="ftr__a">About</Link>
            <Link to="/tech-stack" className="ftr__a">Tech stack</Link>
            <Link to="/careers" className="ftr__a">Careers</Link>
            <Link to="/blog" className="ftr__a">Journal</Link>
            <Link to="/contact" className="ftr__a">Contact</Link>
          </div>
          <div>
            <h3 className="ftr__h">Our products</h3>
            {PRODUCTS.map((p) => (
              <a key={p.key} href={p.url} target="_blank" rel="noopener noreferrer" className="ftr__a">
                {p.name} <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <h3 className="ftr__h ftr__h--gap">Say hello</h3>
            <a href={`mailto:${CONTACT.email}`} className="ftr__a">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="ftr__a">{CONTACT.phone}</a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ftr__a">Instagram <FiArrowUpRight aria-hidden="true" /></a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="ftr__a">LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className="ftr__big" aria-hidden="true">hangoutech</div>

      <div className="ftr__bottom">
        <span>© {new Date().getFullYear()} Hangoutech Private Limited</span>
        <span className="ftr__addr">{CONTACT.address.join(" ")}</span>
        <div className="ftr__socials">
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ftr__social" aria-label="Hangoutech on Instagram">
            <FaInstagram />
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="ftr__social" aria-label="Hangoutech on LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
