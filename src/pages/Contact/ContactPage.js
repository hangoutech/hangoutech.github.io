import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { Reveal, Scribble, SplitWords, EASE } from "../../components/motion";
import { CONTACT } from "../../data/site";
import "./ContactPage.scss";

const WEB3FORMS_KEY = "e31d626e-df48-4ef1-b99c-a05ba9a4addc";

const INDUSTRIES = ["Healthcare", "EdTech", "Logistics", "Retail / D2C", "Agriculture", "Other"];
const PROJECT_TYPES = ["Mobile app", "Web app", "AI agent / automation", "Custom ERP", "IoT solution", "E-commerce platform", "Hospital management system", "Other"];
const BUDGETS = ["Under ₹1L", "₹1L – ₹5L", "₹5L – ₹20L", "₹20L+", "Not sure yet"];
const SOURCES = ["Google search", "LinkedIn", "Email / outreach", "Referral", "Other"];

const INITIAL = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  industry: "",
  projectType: "",
  budget: "",
  message: "",
  source: "",
};

// Journal CTAs link here with ?industry=…&ask=…&from=<post slug> to start the form off.
const ASK_STARTERS = {
  "queue-visit": "I'd like a free clinic queue visit. Clinic name, area and number of doctors: ",
  quote: "I'd like a rough quote. What we need: ",
  consult: "I'd like a free 30-minute consultation. What we're trying to fix: ",
};

const initialFrom = (params) => {
  const industry = params.get("industry");
  return {
    ...INITIAL,
    industry: INDUSTRIES.includes(industry) ? industry : "",
    message: ASK_STARTERS[params.get("ask")] || "",
  };
};

const ChoiceGroup = ({ label, name, options, value, onChange, error, optional }) => (
  <fieldset className={`fm__group ${error ? "has-error" : ""}`}>
    <legend className="fm__label">
      {label} {optional && <span className="fm__opt">optional</span>}
    </legend>
    <div className="fm__choices">
      {options.map((o) => (
        <label key={o} className={`fm__choice ${value === o ? "is-on" : ""}`}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
          {value === o && <FiCheck aria-hidden="true" />}
          {o}
        </label>
      ))}
    </div>
    {error && <span className="fm__err">{error}</span>}
  </fieldset>
);

const Field = ({ label, id, error, optional, children }) => (
  <div className={`fm__field ${error ? "has-error" : ""}`}>
    <label htmlFor={id} className="fm__label">
      {label} {optional && <span className="fm__opt">optional</span>}
    </label>
    {children}
    {error && (
      <span className="fm__err" id={`${id}-err`}>
        {error}
      </span>
    )}
  </div>
);

const ContactPage = () => {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => initialFrom(params));
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});

  const set = (field) => (v) => setForm((f) => ({ ...f, [field]: v }));
  const onInput = (field) => (e) => set(field)(e.target.value);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Enter your name";
    if (!form.company.trim()) e.company = "Enter your company or organisation";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email, like you@company.com";
    if (!form.phone.trim()) e.phone = "Enter a phone number we can reach you on";
    if (!form.industry) e.industry = "Pick the industry closest to yours";
    if (!form.projectType) e.projectType = "Pick what you're building";
    if (form.message.trim().length < 20) e.message = "Add a few more details (at least 20 characters)";
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => {
        const first = document.querySelector(".has-error input, .has-error textarea");
        if (first) first.focus();
      });
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Enquiry from ${form.fullName} — ${form.company}`,
          from_name: "Hangoutech Website",
          name: form.fullName,
          email: form.email,
          phone: form.phone,
          company: form.company,
          industry: form.industry,
          project_type: form.projectType,
          budget: form.budget || "Not specified",
          source: form.source || "Not specified",
          message: form.message,
          ...(params.get("from") && { journal_post: params.get("from") }),
        }),
      });
      const data = await res.json();
      setStatus(data.success ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact | Hangoutech</title>
        <meta
          name="description"
          content="Tell Hangoutech about your project in healthcare, EdTech, logistics, agriculture or D2C. A real person replies within one business day."
        />
        <link rel="canonical" href="https://hangoutech.com/contact" />
      </Helmet>

      <section className="ct">
        <div className="wrap ct__grid">
          <aside className="ct__side">
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
              Contact
            </motion.p>
            <h1 className="display-1 ct__title">
              <SplitWords text="Let's talk about what you're building." delay={0.12} />
            </h1>
            <motion.p
              className="lede ct__lede"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
            >
              Fill in the form and one of the founders will reply within one business day. No sales script, just an
              honest conversation.
            </motion.p>

            <Reveal className="ct__info" delay={0.5}>
              <a href={`mailto:${CONTACT.email}`} className="ct__line">
                <FiMail aria-hidden="true" /> {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref} className="ct__line">
                <FiPhone aria-hidden="true" /> {CONTACT.phone}
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="ct__line">
                <FaLinkedinIn aria-hidden="true" /> linkedin.com/company/hangoutech
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="ct__line">
                <FaInstagram aria-hidden="true" /> @hangoutech
              </a>
              <p className="ct__line ct__line--addr">
                <FiMapPin aria-hidden="true" />
                <span>
                  {CONTACT.address[0]}
                  <br />
                  {CONTACT.address[1]}
                </span>
              </p>
            </Reveal>

            <div className="ct__note">
              <Scribble shape="arrow" color="var(--blue)" width={2} delay={1.2} inView={false} className="ct__arrow" />
              <span className="hand">the more you tell us, the better our first call will be</span>
            </div>
          </aside>

          <motion.div
            className="ct__card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="done"
                  className="ct__done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  role="status"
                >
                  <span className="ct__tick">
                    <FiCheck />
                  </span>
                  <h2 className="display-3">Thanks, {form.fullName.split(" ")[0]}. Message received.</h2>
                  <p className="lede">
                    We'll read it properly and reply to {form.email} within one business day.
                  </p>
                  <div className="btn-row">
                    <Link to="/case-studies" className="btn">
                      Browse our work <FiArrowRight aria-hidden="true" />
                    </Link>
                    <button
                      className="btn btn--ghost"
                      onClick={() => {
                        setForm(INITIAL);
                        setStatus("idle");
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" className="fm" onSubmit={submit} noValidate exit={{ opacity: 0 }}>
                  <div className="fm__row">
                    <Field label="Your name" id="fullName" error={errors.fullName}>
                      <input
                        id="fullName"
                        className="fm__input"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={onInput("fullName")}
                        maxLength={80}
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? "fullName-err" : undefined}
                      />
                    </Field>
                    <Field label="Company / organisation" id="company" error={errors.company}>
                      <input
                        id="company"
                        className="fm__input"
                        autoComplete="organization"
                        value={form.company}
                        onChange={onInput("company")}
                        maxLength={120}
                        aria-invalid={!!errors.company}
                        aria-describedby={errors.company ? "company-err" : undefined}
                      />
                    </Field>
                  </div>
                  <div className="fm__row">
                    <Field label="Email" id="email" error={errors.email}>
                      <input
                        id="email"
                        type="email"
                        className="fm__input"
                        autoComplete="email"
                        value={form.email}
                        onChange={onInput("email")}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-err" : undefined}
                      />
                    </Field>
                    <Field label="Phone" id="phone" error={errors.phone}>
                      <input
                        id="phone"
                        type="tel"
                        className="fm__input"
                        autoComplete="tel"
                        placeholder="+91"
                        value={form.phone}
                        onChange={onInput("phone")}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-err" : undefined}
                      />
                    </Field>
                  </div>

                  <ChoiceGroup label="Your industry" name="industry" options={INDUSTRIES} value={form.industry} onChange={set("industry")} error={errors.industry} />
                  <ChoiceGroup label="What are you building?" name="projectType" options={PROJECT_TYPES} value={form.projectType} onChange={set("projectType")} error={errors.projectType} />
                  <ChoiceGroup label="Budget" name="budget" options={BUDGETS} value={form.budget} onChange={set("budget")} optional />

                  <Field label="Tell us about the project" id="message" error={errors.message}>
                    <textarea
                      id="message"
                      className="fm__input fm__textarea"
                      rows={5}
                      maxLength={2000}
                      placeholder="What are you building, what problem does it solve, and when do you need it?"
                      value={form.message}
                      onChange={onInput("message")}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-err" : undefined}
                    />
                    <span className="fm__count">{form.message.length} / 2000</span>
                  </Field>

                  <Field label="How did you find us?" id="source" optional>
                    <select id="source" className="fm__input fm__select" value={form.source} onChange={onInput("source")}>
                      <option value="">Choose one</option>
                      {SOURCES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {status === "failed" && (
                    <p className="fm__fail" role="alert">
                      Your message didn't send. Check your connection and try again, or email us at{" "}
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                    </p>
                  )}

                  <div className="fm__submit">
                    <button type="submit" className="btn btn--blue" disabled={status === "sending"}>
                      {status === "sending" ? "Sending…" : "Send message"} <FiArrowRight aria-hidden="true" />
                    </button>
                    <span className="fm__privacy">We only use your details to reply to you.</span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
