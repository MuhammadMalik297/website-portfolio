import { motion } from "framer-motion";

export default function ExperienceSection({ experiences, processCards }) {
  return (
    <section className="experience-section" id="experience">
      <div className="section-shell">
        <div className="section-intro">
          <p className="section-label">Experience</p>
          <h2>Hands-on work across product quality, data, ecommerce, and delivery.</h2>
          <p>
            From automation and release confidence to Shopify storefront building, machine learning
            pipelines, and reporting workflows, my background is shaped by practical execution
            rather than one narrow lane.
          </p>
        </div>

        <div className="timeline-list">
          {experiences.map((item, index) => (
            <motion.div
              key={`${item.role}-${item.company}`}
              className="timeline-card premium-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.48, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="timeline-left">
                <p className="timeline-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
              </div>

              <div className="timeline-right">
                <p className="timeline-summary">{item.summary}</p>

                <div className="timeline-highlights">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="timeline-highlight">
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="process-grid-block">
          {processCards.map((card, index) => (
            <motion.div
              key={card.step}
              className="process-card premium-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.44, delay: index * 0.06 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <p className="process-step">{card.step}</p>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}