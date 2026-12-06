import React from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Reveal, Stagger, StaggerItem, SplitWords, EASE } from "../../components/motion";
import Prose from "../../components/Prose";
import CtaBand from "../../components/CtaBand";
import NotFound from "../NotFound";
import { SERIES, ctaFor, postBySlug, relatedPosts } from "../../data/blog";
import { INDUSTRIES } from "../../data/site";
import "./BlogPage.scss";

const SITE = "https://hangoutech.com";

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const PostRow = ({ post }) => (
  <StaggerItem as="li" className="jr__item" style={{ "--c": post.color }}>
    <span className="jr__tag">
      <span className="jr__dot" />
      {post.tag}
    </span>
    <Link to={post.path} className="jr__link">
      <h3 className="jr__title">{post.title}</h3>
      <p className="jr__hook">{post.hook}</p>
    </Link>
    <span className="jr__state">{post.readMins} min read</span>
  </StaggerItem>
);

const BlogPost = () => {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <NotFound />;

  const industry = INDUSTRIES.find((i) => i.key === post.industry);
  const series = post.series && SERIES[post.series];
  const cta = ctaFor(post);
  const related = relatedPosts(post);
  const url = `${SITE}${post.path}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Hangoutech", url: SITE },
    publisher: { "@type": "Organization", name: "Hangoutech", url: SITE },
    keywords: post.meta.keywords,
  };

  return (
    <article className="post" style={{ "--acc": post.color }}>
      <Helmet>
        <title>{post.meta.title}</title>
        <meta name="description" content={post.meta.description} />
        <meta name="keywords" content={post.meta.keywords} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={post.meta.title} />
        <meta property="og:description" content={post.meta.description} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <header className="post__head">
        <div className="wrap post__col">
          <motion.div className="post__crumbs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <Link to="/blog" className="post__back">
              <FiArrowLeft aria-hidden="true" /> Journal
            </Link>
            <span className="jr__tag">
              <span className="jr__dot" style={{ background: post.color }} />
              {series ? series.title : post.tag}
            </span>
          </motion.div>
          <h1 className="post__title">
            <SplitWords text={post.title} delay={0.12} />
          </h1>
          <motion.p
            className="post__hook"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
          >
            {post.hook}
          </motion.p>
          <motion.p className="post__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            Hangoutech team · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMins} min read
          </motion.p>
        </div>
      </header>

      <div className="wrap post__col">
        <Prose source={post.body} className="post__body" />

        <Reveal className="post__aside">
          <p>
            We build software for {industry.title.toLowerCase()} teams: {industry.tagline.toLowerCase()}.{" "}
            <Link to={industry.path}>
              See how we work with {industry.title} <FiArrowRight aria-hidden="true" />
            </Link>
          </p>
        </Reveal>
      </div>

      <CtaBand title={cta.title} sub={cta.sub} button={cta.button} to={cta.to} note={cta.note} />

      {related.length > 0 && (
        <section className="sec--tight post__related">
          <div className="wrap">
            <Reveal as="p" className="eyebrow">
              {series ? `More from the ${series.title}` : "Keep reading"}
            </Reveal>
            <Stagger as="ul" className="jr__list" gap={0.06}>
              {related.map((p) => (
                <PostRow key={p.slug} post={p} />
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </article>
  );
};

export default BlogPost;
