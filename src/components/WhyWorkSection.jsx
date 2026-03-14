function SkillPill({ children }) {
  return <span className="skill-pill">{children}</span>;
}

export default function WhyWorkSection({
  whyWorkWithMe,
  educationItems,
  skillGroups,
}) {
  return (
    <section className="why-work-section">
      <div className="section-shell why-work-grid">
        <div className="why-main-card">
          <p className="section-label">Why work with me</p>
          <h2>{whyWorkWithMe.title}</h2>

          {whyWorkWithMe.paragraphs.map((paragraph) => (
            <p key={paragraph} className="why-main-paragraph">
              {paragraph}
            </p>
          ))}

          <div className="why-bullet-list">
            {whyWorkWithMe.bullets.map((point) => (
              <div key={point} className="why-bullet-item">
                <span className="why-bullet-dot" />
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="why-side-grid">
          <div className="why-side-card">
            <p className="section-label">Education</p>

            <div className="education-list">
              {educationItems.map((item) => (
                <div key={`${item.title}-${item.meta}`} className="education-item">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.org}</p>
                  </div>
                  <span>{item.meta}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="why-side-card">
            <p className="section-label">Skills and foundation</p>

            <div className="skills-group-list">
              {skillGroups.map((group) => (
                <div key={group.label} className="skills-group-card">
                  <p className="skills-group-title">{group.label}</p>
                  <div className="skills-pill-row">
                    {group.items.map((item) => (
                      <SkillPill key={item}>{item}</SkillPill>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}