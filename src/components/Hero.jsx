import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

function Pill({ children }) {
  return <span className="hero-pill">{children}</span>;
}

function CredibilityCard({ index, isActive, variant, label, title, text, icon, onActivate }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`floating-credibility-card floating-credibility-card--${variant}`}
      style={{ zIndex: isActive ? 120 : 10 + index }}
      initial={false}
      animate={
        reduceMotion
          ? {}
          : isActive
            ? { x: "-8%", scale: 1.03, opacity: 1 }
            : { x: "60%", scale: 0.96, opacity: 0.7 }
      }
      transition={
        reduceMotion
          ? {}
          : {
              type: "spring",
              stiffness: 260,
              damping: 22,
            }
      }
      onMouseEnter={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      onClick={() => onActivate((current) => (current === index ? null : index))}
    >
      <div className="floating-credibility-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <p className="floating-credibility-label">{label}</p>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </motion.div>
  );
}

function MobileCredibilityCard({ label, title, text, icon }) {
  return (
    <div className="mobile-credibility-card">
      <div className="floating-credibility-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <p className="floating-credibility-label">{label}</p>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function ProofCard({ index, title, text }) {
  return (
    <motion.div
      className="proof-card"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.42 + index * 0.08 }}
    >
      <p className="proof-index">0{index}</p>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  );
}

export default function Hero({ heroData, contactConfig, services, projects }) {
  const reduceMotion = useReducedMotion();

  const [activeCredibility, setActiveCredibility] = useState(null);
  const credibilityDeckRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!credibilityDeckRef.current) return;
      if (!credibilityDeckRef.current.contains(event.target)) {
        setActiveCredibility(null);
      }
    }

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const credibility = [
    {
      variant: "a",
      label: "AI / ML",
      title: "Decision-grade models",
      text: "From data to deployment, with clean evaluation.",
      icon: "⟡",
    },
    {
      variant: "b",
      label: "Data / BI",
      title: "Dashboards that drive action",
      text: "Power BI clarity + stakeholder-ready storytelling.",
      icon: "◈",
    },
    {
      variant: "c",
      label: "Automation",
      title: "Systems that run themselves",
      text: "Workflow automation, integrations, reliable ops.",
      icon: "⌁",
    },
    {
      variant: "d",
      label: "QA / Reliability",
      title: "Quality as a product feature",
      text: "Test strategy, traceability, and risk control.",
      icon: "◎",
    },
  ];

  return (
    <section className="hero-section" id="top">
      <div className="hero-grid cinematic-hero-grid">
        <div className="hero-left">
          <motion.div
            className="hero-pill-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            {heroData.badges.map((badge) => (
              <Pill key={badge}>{badge}</Pill>
            ))}
          </motion.div>

          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            {heroData.kicker}
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            {heroData.heading}
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
          >
            {heroData.description}
          </motion.p>

          <motion.div
            className="hero-signal-row"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
          >
            <div className="hero-signal-chip">
              <span>Core focus</span>
              <strong>AI · ML · BI · Automation</strong>
            </div>

            <div className="hero-signal-chip">
              <span>Portfolio depth</span>
              <strong>
                {services.length} services · {projects.length} projects
              </strong>
            </div>
          </motion.div>

          <motion.div
            className="hero-action-row"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
          >
            <a href="#services" className="hero-btn hero-btn-primary">
              Explore services
            </a>
            <a href="#projects" className="hero-btn hero-btn-secondary">
              View work
            </a>
            <a href={`mailto:${contactConfig.email}`} className="hero-btn hero-btn-secondary">
              Email me
            </a>
          </motion.div>

          <div className="proof-grid cinematic-proof-grid">
            {heroData.proofCards.map((card, index) => (
              <ProofCard
                key={card.title}
                index={index + 1}
                title={card.title}
                text={card.text}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.24 }}
        >
          <div className="portrait-stage">
            <div className="hero-photo-card cinematic-photo-card">
              <motion.img
                src="/assets/muhammad-malik-portrait.jpeg"
                alt="Muhammad Malik portrait"
                className="hero-photo"
                initial={reduceMotion ? false : { scale: 1.08, opacity: 0.72 }}
                animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
                transition={{ duration: 1.15, delay: 0.28 }}
              />
              <div className="hero-photo-overlay" />
              <div className="hero-photo-badge">{heroData.visualBadge}</div>
              <div className="hero-orbit-badge">AI · Data · QA · Systems</div>

              <div className="hero-photo-copy">
                <p className="hero-kicker hero-photo-kicker">{heroData.visualHeading}</p>
                <h2>{heroData.visualHeading}</h2>
                <p>{heroData.visualCopy}</p>
              </div>
            </div>

            <motion.div
              className="hero-credibility-float"
              ref={credibilityDeckRef}
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }
              onMouseLeave={() => setActiveCredibility(null)}
            >
              {credibility.map((card, index) => (
                <CredibilityCard
                  key={card.variant}
                  index={index}
                  isActive={activeCredibility === index}
                  onActivate={setActiveCredibility}
                  {...card}
                />
              ))}
            </motion.div>
          </div>

          <div className="mobile-credibility-grid">
            {credibility.map((card) => (
              <MobileCredibilityCard key={`m-${card.variant}`} {...card} />
            ))}
          </div>

          <div className="hero-contact-card">
            <p className="hero-highlight-kicker">Public contact</p>
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
            <a href={contactConfig.phoneHref}>Phone: {contactConfig.phoneLabel}</a>
            <a href={contactConfig.whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp: {contactConfig.whatsappLabel}
            </a>
            <a href={contactConfig.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={contactConfig.linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}