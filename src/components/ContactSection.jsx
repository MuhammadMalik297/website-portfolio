import { useState } from "react";

export default function ContactSection({ contactConfig, cvPath }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    const subjectBase = form.name
      ? `Portfolio enquiry from ${form.name}`
      : "Portfolio enquiry";

    const lines = [
      form.name ? `Name: ${form.name}` : "",
      form.email ? `Email: ${form.email}` : "",
      "",
      form.message || "Hi Muhammad, I would like to discuss a project or opportunity with you.",
    ].filter(Boolean);

    const subject = encodeURIComponent(subjectBase);
    const body = encodeURIComponent(lines.join("\n"));

    window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-grid">
        <div className="contact-main-card">
          <p className="section-label">Contact</p>
          <h2>Let's build something that genuinely helps.</h2>

          <p className="contact-main-copy">
            Whether you need a website, Shopify store, QA support, a BI system,
            a custom AI idea, or a business helper tool that does not fit a standard box,
            send it through. I am open to both defined projects and open-ended conversations.
          </p>

          <div className="contact-mini-grid">
            <div className="contact-mini-card">
              <p className="contact-mini-label">Best for</p>
              <h3>Founders and businesses</h3>
              <p>
                Websites, stores, dashboards, AI ideas, and custom tools that support real growth.
              </p>
            </div>

            <div className="contact-mini-card">
              <p className="contact-mini-label">Also open to</p>
              <h3>Recruiters and product teams</h3>
              <p>
                QA, automation, data work, analytics, and technical roles where clear thinking matters.
              </p>
            </div>
          </div>

          <div className="contact-link-list">
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
            <a href={contactConfig.phoneHref}>Calls: {contactConfig.phoneLabel}</a>
            <a href={contactConfig.whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp: {contactConfig.whatsappLabel}
            </a>
            <a href={contactConfig.githubUrl} target="_blank" rel="noreferrer">
              github.com/MuhammadMalik297
            </a>
            <a href={contactConfig.linkedInUrl} target="_blank" rel="noreferrer">
              linkedin.com/in/muhammad-malik-b687b4223
            </a>
          </div>

          <div className="contact-action-row">
            <a
              href={cvPath}
              target="_blank"
              rel="noreferrer"
              className="hero-btn hero-btn-primary"
            >
              Download CV
            </a>

            <a
              href={contactConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-btn hero-btn-secondary"
            >
              WhatsApp me
            </a>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <p className="contact-form-title">Project enquiry</p>
          <p className="contact-form-copy">
            Fill this in and it opens an email draft directly to Muhammad.
          </p>

          <label className="contact-field">
            <span>Your name</span>
            <input
              type="text"
              value={form.name}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, name: event.target.value }))
              }
              placeholder="Your name"
            />
          </label>

          <label className="contact-field">
            <span>Your email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, email: event.target.value }))
              }
              placeholder="you@example.com"
            />
          </label>

          <label className="contact-field">
            <span>What do you need help with?</span>
            <textarea
              rows={7}
              value={form.message}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, message: event.target.value }))
              }
              placeholder="Describe the website, system, store, product, or idea you want help with."
            />
          </label>

          <div className="contact-action-row">
            <button type="submit" className="hero-btn hero-btn-primary">
              Open email draft
            </button>

            <a
              href={`mailto:${contactConfig.email}`}
              className="hero-btn hero-btn-secondary"
            >
              Direct email
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}