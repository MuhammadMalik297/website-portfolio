function SignaturePill({ children }) {
  return <span className="signature-pill">{children}</span>;
}

const signatureHighlights = [
  {
    index: "01",
    eyebrow: "AI and ML systems",
    title: "Custom intelligence built around real business use cases.",
    copy:
      "From forecasting and computer vision to tailored internal helpers, I focus on AI that solves real problems instead of simply sounding impressive.",
    pills: ["Custom AI", "Forecasting", "Computer vision", "Business tools"],
    theme: "gold",
  },
  {
    index: "02",
    eyebrow: "Data and BI systems",
    title: "Dashboards, ETL, and reporting that help teams decide with clarity.",
    copy:
      "The goal is not just cleaner data. It is helping businesses understand what is working, where friction exists, and what to improve next.",
    pills: ["Dashboards", "ETL", "Reporting", "Business insight"],
    theme: "teal",
  },
  {
    index: "03",
    eyebrow: "Automation, QA, and digital growth",
    title: "Systems that strengthen products, releases, presence, and trust.",
    copy:
      "That can mean release confidence for a product team, or a stronger website and storefront for a business that cannot afford to lose leads online.",
    pills: ["QA automation", "Release confidence", "Web presence", "Shopify"],
    theme: "mix",
  },
];

export default function SignatureShowcaseSection() {
  return (
    <section className="signature-section">
      <div className="section-shell signature-grid">
        <div className="signature-sticky-card">
          <p className="section-label">Cinematic capability mix</p>
          <h2>Built to make visitors stop, understand your value, and keep scrolling.</h2>
          <p>
            This section is designed to feel more premium and intentional than a normal services
            grid. It introduces your strongest value through systems, not just categories.
          </p>
          <p>
            The point is to make recruiters, founders, and clients immediately feel that they are
            looking at someone who understands both technical depth and digital presentation.
          </p>

          <div className="signature-chip-row">
            <div className="signature-chip">
              <span>Primary identity</span>
              <strong>AI · ML · BI · Automation</strong>
            </div>
            <div className="signature-chip">
              <span>Also supports</span>
              <strong>Websites · Shopify · Business systems</strong>
            </div>
          </div>
        </div>

        <div className="signature-card-stack">
          {signatureHighlights.map((item) => (
            <div
              key={item.index}
              className={`signature-card signature-card--${item.theme}`}
            >
              <div className="signature-card-head">
                <span className="signature-card-index">{item.index}</span>
                <p className="signature-card-eyebrow">{item.eyebrow}</p>
              </div>

              <h3>{item.title}</h3>
              <p>{item.copy}</p>

              <div className="signature-card-pills">
                {item.pills.map((pill) => (
                  <SignaturePill key={pill}>{pill}</SignaturePill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}