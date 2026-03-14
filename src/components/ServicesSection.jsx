import { motion } from "framer-motion";

function ServicePill({ children }) {
  return <span className="service-pill">{children}</span>;
}

export default function ServicesSection({ services }) {
  return (
    <section className="services-section" id="services">
      <div className="section-shell">
        <div className="section-intro">
          <p className="section-label">Services</p>
          <h2>
            Built for practical work, open-ended problems, and businesses that need real help.
          </h2>
          <p>
            Most real projects do not arrive in one neat category. Sometimes the business needs a
            better website. Sometimes it needs a Shopify store, reporting system, automation flow,
            or a custom AI idea. I enjoy meeting people where they are and building something that
            genuinely helps.
          </p>
        </div>

        <div className="services-grid-block">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                className="service-card premium-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.46, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="service-icon-wrap">
                  <Icon size={20} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.blurb}</p>

                <div className="service-pill-row">
                  {service.points.map((point) => (
                    <ServicePill key={point}>{point}</ServicePill>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="services-note-card premium-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          <p className="section-label">Open-ended support</p>
          <p>
            If your idea does not fit perfectly into one category, that is completely fine. Some of
            the best work starts with a simple problem that needs solving. I am open to helping in a
            way that makes sense for the business, the people behind it, and the customers they
            serve.
          </p>
          <p>
            In today’s environment, businesses can quietly lose trust and leads when their online
            presence, systems, reporting, or internal tools are not strong enough. Fixing those
            things matters, whether the business is small, growing, or already established.
          </p>
        </motion.div>
      </div>
    </section>
  );
}