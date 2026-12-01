import React from "react";
import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import { FaLocationDot, FaClock, FaIndianRupeeSign } from "react-icons/fa6";
import { PageHero, AccordionItem } from "../../components/Shared";
import { Reveal, Stagger, StaggerItem } from "../../components/motion";
import { openings, benefits, process } from "../../data/careers";
import { CONTACT } from "../../data/site";
import "./CareersPage.scss";

const applyHref = (title) =>
  `mailto:${CONTACT.careersEmail}?subject=${encodeURIComponent(`Application: ${title}`)}&body=${encodeURIComponent(
    `Hi Hangoutech team,\n\nI'm applying for the ${title} role.\n\n[Tell us a bit about yourself and attach your CV]`
  )}`;

const CareersPage = () => (
  <>
    <Helmet>
      <title>Careers | Hangoutech</title>
      <meta
        name="description"
        content="Join Hangoutech: full stack, Flutter, UI/UX and business development roles. Remote-friendly, real ownership, small team working directly with the founders."
      />
      <link rel="canonical" href="https://hangoutech.com/careers" />
    </Helmet>

    <PageHero
      eyebrow="Careers"
      title="Do the best work of your career, from anywhere in India."
      lede="We're a small team that ships software used by doctors, students, drivers and farmers. You'll own real features, work directly with the founders, and see your work in people's hands within weeks."
      note="no ticket factories here"
    />

    <section className="sec--tight">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">Open roles · {openings.length}</Reveal>
        </div>
        <Reveal className="cr__jobs">
          {openings.map((job) => (
            <AccordionItem
              key={job.id}
              q={
                <span className="cr__job-head">
                  <span className="cr__job-title">{job.title}</span>
                  <span className="cr__job-meta">
                    <span>{job.dept}</span>
                    <span>
                      <FaLocationDot aria-hidden="true" /> {job.location}
                    </span>
                    <span>
                      <FaClock aria-hidden="true" /> {job.experience}
                    </span>
                    <span>
                      <FaIndianRupeeSign aria-hidden="true" /> {job.salary}
                    </span>
                  </span>
                </span>
              }
            >
              <div className="cr__job">
                <p className="cr__about">{job.about}</p>
                <div className="chip-row">
                  {job.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                  <span className="chip">{job.type}</span>
                </div>
                <div className="cr__lists">
                  <div>
                    <h4 className="cr__h">You'll</h4>
                    <ul>
                      {job.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="cr__h">You have</h4>
                    <ul>
                      {job.requirements.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                    <h4 className="cr__h cr__h--gap">Nice to have</h4>
                    <ul className="cr__dim">
                      {job.niceToHave.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <a href={applyHref(job.title)} className="btn">
                  Apply for this role <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </AccordionItem>
          ))}
        </Reveal>
        <Reveal as="p" className="cr__open">
          Don't see your role? Write to{" "}
          <a className="text-link" href={`mailto:${CONTACT.careersEmail}?subject=Open application`}>
            {CONTACT.careersEmail}
          </a>{" "}
          and tell us what you'd like to build.
        </Reveal>
      </div>
    </section>

    <section className="sec sec--white">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">Why people join</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Small team. Big ownership.
          </Reveal>
        </div>
        <Stagger className="cr__perks" gap={0.06}>
          {benefits.map((b) => (
            <StaggerItem key={b.title} className="cr__perk">
              <span className="cr__perk-icon">{b.icon}</span>
              <h3 className="cr__perk-title">{b.title}</h3>
              <p>{b.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="p" className="eyebrow">How hiring works</Reveal>
          <Reveal as="h2" className="display-2" delay={0.05}>
            Four steps. Usually done in two weeks.
          </Reveal>
        </div>
        <Stagger as="ol" className="cr__steps" gap={0.1}>
          {process.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="cr__step">
              <span className="cr__step-n">{i + 1}</span>
              <h3 className="cr__step-title">{p.title}</h3>
              <p>{p.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  </>
);

export default CareersPage;
