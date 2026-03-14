import { motion } from "framer-motion";

function CasePill({ children }) {
  return <span className="case-pill">{children}</span>;
}

export default function CaseStudiesSection({ caseStudies }) {
  return (
    <section className="case-studies-section" id="case-studies">
      <div className="section-shell">
        <div className="section-intro">
          <p className="section-label">Case studies</p>
          <h2>A few deeper looks behind the work.</h2>
          <p>
            These case studies show how I think through different kinds of problems, from
            accessibility and QA systems to storefront work and machine learning optimisation.
          </p>
        </div>

        <div className="case-grid-block">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              className="case-card premium-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="case-top-row">
                <div>
                  <p className="case-subtitle">{study.subtitle}</p>
                  <h3>{study.title}</h3>
                </div>

                <div className="case-token">Deep dive</div>
              </div>

              <p className="case-role">{study.role}</p>

              <div className="case-inner-grid">
                <div className="case-box">
                  <p className="case-box-label">Problem</p>
                  <p>{study.problem}</p>
                </div>

                <div className="case-box">
                  <p className="case-box-label">Solution</p>
                  <p>{study.solution}</p>
                </div>

                <div className="case-box">
                  <p className="case-box-label">Tools</p>
                  <div className="case-pill-row">
                    {study.tools.map((tool) => (
                      <CasePill key={tool}>{tool}</CasePill>
                    ))}
                  </div>
                </div>

                <div className="case-box">
                  <p className="case-box-label">Outcome</p>
                  <p>{study.outcome}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}