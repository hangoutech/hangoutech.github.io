import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import "./styles/global.scss";

import Header from "./components/Header";
import Footer from "./components/Footer";
import { EASE } from "./components/motion";

import HomePage from "./pages/Home/HomePage";
import ProductsPage from "./pages/Products/ProductsPage";
import ServicesPage from "./pages/Services/ServicesPage";
import ContactPage from "./pages/Contact/ContactPage";
import IndustriesHub from "./pages/Industries/IndustriesHub";
import IndustryPage from "./pages/Industries/IndustryPage";
import AboutPage from "./pages/About/AboutPage";
import CaseStudiesPage from "./pages/CaseStudies/CaseStudiesPage";
import BlogPage from "./pages/Blog/BlogPage";
import BlogPost from "./pages/Blog/BlogPost";
import TechStackPage from "./pages/TechStack/TechStackPage";
import CareersPage from "./pages/Careers/CareersPage";
import NotFound from "./pages/NotFound";

let lenis = null;

function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.__lenis = lenis; // lets overlays (the menu drawer) pause smooth scroll
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenis = null;
      window.__lenis = null;
    };
  }, []);
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        if (lenis) lenis.scrollTo(el, { offset: -100 });
        else el.scrollIntoView({ behavior: "smooth" });
      }, 450);
      return () => clearTimeout(t);
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// People type /blogs; the journal lives at /blog.
const BlogsRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={slug ? `/blog/${slug}` : "/blog"} replace />;
};

const Page = ({ children }) => (
  <motion.main
    id="main"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.5, ease: EASE }}
  >
    {children}
  </motion.main>
);

function App() {
  const location = useLocation();
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><HomePage /></Page>} />
          <Route path="/services" element={<Page><ServicesPage /></Page>} />
          <Route path="/products" element={<Page><ProductsPage /></Page>} />
          <Route path="/industries" element={<Page><IndustriesHub /></Page>} />
          <Route path="/industries/:slug" element={<Page><IndustryPage /></Page>} />
          <Route path="/about" element={<Page><AboutPage /></Page>} />
          <Route path="/case-studies" element={<Page><CaseStudiesPage /></Page>} />
          <Route path="/blog" element={<Page><BlogPage /></Page>} />
          <Route path="/blog/:slug" element={<Page><BlogPost /></Page>} />
          <Route path="/blogs" element={<BlogsRedirect />} />
          <Route path="/blogs/:slug" element={<BlogsRedirect />} />
          <Route path="/tech-stack" element={<Page><TechStackPage /></Page>} />
          <Route path="/careers" element={<Page><CareersPage /></Page>} />
          <Route path="/contact" element={<Page><ContactPage /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}

export default App;
