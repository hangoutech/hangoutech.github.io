import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiChevronDown, FiMail, FiPhone, FiX } from "react-icons/fi";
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
    items: SERVICES.map((s, i) => ({ to: `/services#${s.slug}`, title: s.title, sub: s.points.slice(0, 2).join(" · "), color: SERVICE_COLORS[i], tag: s.tag })),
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
        <span>
          {menu.label}
          <span className="mnav__count">{menu.items.length}</span>
        </span>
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
                    <span className="mnav__sub-title">{it.title}</span>
                    {it.tag && <span className="mnav__tag">{it.tag}</span>}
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
  const burgerRef = useRef(null);
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpen = useRef(false);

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

  // Lock page scroll (incl. Lenis) while the drawer is open; move focus in, and
  // hand it back to the menu button when it closes.
  useEffect(() => {
    const lenis = window.__lenis;
    if (mobile) {
      wasOpen.current = true;
      if (lenis) lenis.stop();
      requestAnimationFrame(() => closeRef.current && closeRef.current.focus({ preventScroll: true }));
    } else {
      if (lenis) lenis.start();
      if (wasOpen.current && burgerRef.current) burgerRef.current.focus({ preventScroll: true });
      wasOpen.current = false;
    }
  }, [mobile]);

  const trapFocus = (e) => {
    if (e.key !== "Tab" || !drawerRef.current) return;
    const items = drawerRef.current.querySelectorAll('a[href], button:not([disabled])');
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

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
          <NavLink to="/blog" className="nav__link">Journal</NavLink>
        </nav>

        <div className="hdr__end">
          <Link to="/contact" className="btn btn--sm hdr__cta">
            Start a project
          </Link>
          <button
            ref={burgerRef}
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
            key="backdrop"
            className="mnav-backdrop"
            aria-hidden="true"
            onClick={() => setMobile(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        )}
        {mobile && (
          <motion.aside
            key="drawer"
            id="mobile-menu"
            ref={drawerRef}
            className="mnav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            onKeyDown={trapFocus}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="mnav__head">
              <Link to="/" className="mnav__brand" aria-label="Hangoutech home">
                <Wordmark light />
              </Link>
              <button ref={closeRef} className="mnav__close" aria-label="Close menu" onClick={() => setMobile(false)}>
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="mnav__body" data-lenis-prevent>
              <nav className="mnav__list" aria-label="Mobile">
                {MOBILE_MAIN.map((l, i) => (
                  <motion.div
                    key={l.to || l.menu}
                    className="mnav__row"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.12 + i * 0.04 }}
                  >
                    {l.menu ? (
                      <MobileGroup id={l.menu} expanded={expanded} setExpanded={setExpanded} />
                    ) : (
                      <NavLink to={l.to} end={l.to === "/"} className="mnav__link">
                        <span>{l.label}</span>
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
                transition={{ delay: 0.4 }}
              >
                <span className="mnav__label">More</span>
                <div className="mnav__more-list">
                  {MOBILE_MORE.map((l) => (
                    <NavLink key={l.to} to={l.to} className="mnav__more-link">
                      {l.label}
                    </NavLink>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              className="mnav__foot"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: EASE }}
            >
              <Link to="/contact" className="btn btn--light mnav__cta">
                Start a project <FiArrowRight aria-hidden="true" />
              </Link>
              <div className="mnav__quick">
                <a href={CONTACT.phoneHref} className="mnav__chip">
                  <FiPhone aria-hidden="true" /> Call
                </a>
                <a href={`mailto:${CONTACT.email}`} className="mnav__chip">
                  <FiMail aria-hidden="true" /> Email
                </a>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="mnav__chip mnav__chip--icon" aria-label="Hangoutech on Instagram">
                  <FaInstagram aria-hidden="true" />
                </a>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="mnav__chip mnav__chip--icon" aria-label="Hangoutech on LinkedIn">
                  <FaLinkedinIn aria-hidden="true" />
                </a>
              </div>
              <p className="hand mnav__note">a real person replies, usually the same day ✌</p>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
