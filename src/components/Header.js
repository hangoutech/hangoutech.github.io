import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiChevronDown, FiMail, FiPhone } from "react-icons/fi";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import logo from "../assets/logos/hangotech-logo.png";
import { INDUSTRIES, SERVICES, CONTACT } from "../data/site";
import { EASE } from "./motion";
import "./Header.scss";

export const Wordmark = ({ light }) => (
  <span className={`wordmark ${light ? "wordmark--light" : ""}`}>
    <img src={logo} alt="" width="22" height="28" />
    <span>hangoutech</span>
  </span>
);

const SERVICE_COLORS = ["var(--blue)", "var(--red)", "var(--yellow)", "var(--green)", "var(--plum)", "var(--blue)", "var(--red)", "var(--green)"];

const MENUS = {
  services: {
    label: "Services",
    items: SERVICES.map((s, i) => ({ to: `/services#${s.slug}`, title: s.title, sub: s.points.slice(0, 2).join(" · "), color: SERVICE_COLORS[i] })),
    footer: { to: "/services", label: "All services & ways to work with us" },
  },
  industries: {
    label: "Industries",
    items: INDUSTRIES.map((i) => ({ to: i.path, title: i.title, sub: i.tagline, color: i.color })),
    footer: { to: "/industries", label: "All industries" },
  },
};

const Dropdown = ({ id, open, setOpen }) => {
  const menu = MENUS[id];
  return (
    <div
      className="nav__drop"
      onMouseEnter={() => setOpen(id)}
      onMouseLeave={() => setOpen(null)}
    >
      <button
        className="nav__link nav__link--btn"
        aria-expanded={open === id}
        aria-controls={`menu-${id}`}
        onClick={() => setOpen(open === id ? null : id)}
      >
        {menu.label}
        <FiChevronDown className={`nav__chev ${open === id ? "is-open" : ""}`} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open === id && (
          <motion.div
            id={`menu-${id}`}
            className={`nav__panel nav__panel--${id}`}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {menu.items.map((it) => {
              const inner = (
                <>
                  <span className="nav__dot" style={{ background: it.color }} />
                  <span>
                    <span className="nav__panel-title">
                      {it.title}
                      {it.href && <FiArrowUpRight aria-hidden="true" />}
                    </span>
                    <span className="nav__panel-sub">{it.sub}</span>
                  </span>
                </>
              );
              return it.href ? (
                <a key={it.title} href={it.href} target="_blank" rel="noopener noreferrer" className="nav__panel-item">
                  {inner}
                </a>
              ) : (
                <Link key={it.title} to={it.to} className="nav__panel-item">
                  {inner}
                </Link>
              );
            })}
            <Link to={menu.footer.to} className="nav__panel-foot">
              {menu.footer.label} →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MOBILE_MAIN = [
  { to: "/", label: "Home" },
  { menu: "services" },
  { menu: "industries" },
  { to: "/case-studies", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Our products" },
];

const MOBILE_MORE = [
  { to: "/tech-stack", label: "Tech stack" },
  { to: "/careers", label: "Careers" },
  { to: "/blog", label: "Journal" },
];

const MobileGroup = ({ id, expanded, setExpanded }) => {
  const menu = MENUS[id];
  const isOpen = expanded === id;
  return (
    <div className={`mnav__group ${isOpen ? "is-open" : ""}`}>
      <button
        className="mnav__link mnav__link--btn"
        aria-expanded={isOpen}
        aria-controls={`mnav-${id}`}
        onClick={() => setExpanded(isOpen ? null : id)}
      >
        {menu.label}
        <span className="mnav__plus" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`mnav-${id}`}
            className="mnav__sub"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <ul className="mnav__sub-list">
              {menu.items.map((it) => (
                <li key={it.title}>
                  <Link to={it.to} className="mnav__sub-link">
                    <span className="mnav__sub-dot" style={{ background: it.color }} />
                    {it.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={menu.footer.to} className="mnav__sub-all">
              {menu.footer.label} <FiArrowRight aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
    setExpanded(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobile(false);
        setOpen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  useEffect(() => {
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <header className={`hdr ${scrolled ? "hdr--scrolled" : ""}`}>
      <div className="hdr__bar wrap">
        <Link to="/" className="hdr__brand" aria-label="Hangoutech home">
          <Wordmark />
        </Link>

        <nav className="nav" ref={navRef} aria-label="Main">
          <Dropdown id="services" open={open} setOpen={setOpen} />
          <Dropdown id="industries" open={open} setOpen={setOpen} />
          <NavLink to="/case-studies" className="nav__link">Work</NavLink>
          <NavLink to="/about" className="nav__link">About</NavLink>
          <NavLink to="/products" className="nav__link">Products</NavLink>
        </nav>

        <div className="hdr__end">
          <Link to="/contact" className="btn btn--sm hdr__cta">
            Start a project
          </Link>
          <button
            className={`burger ${mobile ? "is-open" : ""}`}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((m) => !m)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            className="mnav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="mnav__inner">
              <nav className="mnav__list" aria-label="Mobile">
                {MOBILE_MAIN.map((l, i) => (
                  <motion.div
                    key={l.to || l.menu}
                    className="mnav__row"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.045 }}
                  >
                    {l.menu ? (
                      <MobileGroup id={l.menu} expanded={expanded} setExpanded={setExpanded} />
                    ) : (
                      <NavLink to={l.to} end={l.to === "/"} className="mnav__link">
                        {l.label}
                        <FiArrowRight className="mnav__go" aria-hidden="true" />
                      </NavLink>
                    )}
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mnav__more"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                {MOBILE_MORE.map((l) => (
                  <NavLink key={l.to} to={l.to} className="mnav__more-link">
                    {l.label}
                  </NavLink>
                ))}
              </motion.div>

              <motion.div
                className="mnav__foot"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
              >
                <Link to="/contact" className="btn btn--light mnav__cta">
                  Start a project <FiArrowRight aria-hidden="true" />
                </Link>
                <div className="mnav__contact">
                  <a href={CONTACT.phoneHref}>
                    <FiPhone aria-hidden="true" /> {CONTACT.phone}
                  </a>
                  <a href={`mailto:${CONTACT.email}`}>
                    <FiMail aria-hidden="true" /> {CONTACT.email}
                  </a>
                </div>
                <div className="mnav__bottom">
                  <p className="hand mnav__note">we reply within a day ✌</p>
                  <div className="mnav__socials">
                    <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Hangoutech on Instagram">
                      <FaInstagram />
                    </a>
                    <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Hangoutech on LinkedIn">
                      <FaLinkedinIn />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
