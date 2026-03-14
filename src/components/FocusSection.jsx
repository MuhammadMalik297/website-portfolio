function FocusPill({ children }) {
  return <span className="focus-pill">{children}</span>;
}

export default function FocusSection({
  focusModes,
  selectedFocus,
  setSelectedFocus,
  tickerItems,
}) {
  const activeMode = focusModes[selectedFocus];
  const ActiveIcon = activeMode.icon;

  return (
    <section className="focus-section">
      <div className="section-shell">
        <div className="ticker-wrap">
          <div className="ticker-track">
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <div className="ticker-item" key={`${item}-${index}`}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="focus-grid">
          <div className="focus-card">
            <div className="focus-card-top">
              <div>
                <p className="section-label">How I can help</p>
                <h2>Choose the direction that fits your need</h2>
              </div>
            </div>

            <div className="focus-mode-grid">
              {focusModes.map((mode, index) => {
                const Icon = mode.icon;
                const isActive = selectedFocus === index;

                return (
                  <button
                    key={mode.label}
                    type="button"
                    className={`focus-mode ${isActive ? "is-active" : ""}`}
                    onClick={() => setSelectedFocus(index)}
                  >
                    <Icon size={18} />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="focus-panel">
              <div className="focus-panel-top">
                <div className="focus-icon-wrap">
                  <ActiveIcon size={20} />
                </div>
                <div>
                  <p className="focus-mini-label">Selected focus</p>
                  <h3>{activeMode.label}</h3>
                </div>
              </div>

              <p>{activeMode.blurb}</p>

              <div className="focus-pill-row">
                {activeMode.chips.map((chip) => (
                  <FocusPill key={chip}>{chip}</FocusPill>
                ))}
              </div>
            </div>
          </div>

          <div className="focus-side-card">
            <p className="section-label">Premium capability mix</p>
            <h2>Technical depth first, digital growth support second.</h2>
            <p>
              The site deliberately leads with AI, ML, BI, automation, and QA so people
              understand the technical foundation first. Websites and Shopify are included
              as part of a broader capability set, not as the whole story.
            </p>
            <p>
              That makes the portfolio stronger for recruiters and product teams, while still
              being highly attractive for founders and businesses that need their online presence
              and systems to work harder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}