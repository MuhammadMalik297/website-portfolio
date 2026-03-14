export default function AudienceSection({
  audienceModes,
  activeAudience,
  selectedAudience,
  setSelectedAudience,
}) {
  return (
    <section className="audience-section" id="about">
      <div className="section-shell audience-grid">
        <div className="audience-card">
          <p className="section-label">Who this is for</p>

          <div className="audience-tabs">
            {audienceModes.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`audience-tab ${
                  selectedAudience === item.key ? "is-active" : ""
                }`}
                onClick={() => setSelectedAudience(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="audience-content">
            <h2>{activeAudience.title}</h2>
            <p>{activeAudience.text}</p>

            <div className="audience-bullets">
              {activeAudience.bullets.map((bullet) => (
                <div key={bullet} className="audience-bullet">
                  {bullet}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="audience-side-card">
          <p className="section-label">Why this matters</p>
          <h2>Online presence, systems, and trust now directly affect growth.</h2>
          <p>
            Businesses can lose leads quietly when their online presence feels outdated,
            their store flow is weak, their reports are unclear, or their product quality
            is inconsistent. The right digital foundation helps people trust faster and act sooner.
          </p>
          <p>
            That is why this portfolio is not just about showing skills. It is built around
            the kind of work that helps products run better and businesses grow more confidently online.
          </p>
        </div>
      </div>
    </section>
  );
}