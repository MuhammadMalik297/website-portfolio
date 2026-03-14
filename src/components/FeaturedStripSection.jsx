import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FeaturedStripSection({ projects }) {
  const repoProjects = projects.filter((project) => project.href);
  const featuredBase =
    repoProjects.length >= 6 ? repoProjects.slice(0, 6) : projects.slice(0, 6);

  const featuredLoop = [...featuredBase, ...featuredBase];

  return (
    <section className="featured-strip-section">
      <div className="section-shell">
        <div className="section-intro featured-strip-intro">
          <p className="section-label">Featured work</p>
          <h2>Signals of depth, systems thinking, and technical range.</h2>
          <p>
            Instead of letting the portfolio feel like one long stack of cards,
            this band adds motion and rhythm while highlighting some of the work
            that best represents your technical depth and delivery style.
          </p>
        </div>

        <div className="featured-marquee">
          <div className="featured-track">
            {featuredLoop.map((project, index) => {
              const Icon = project.icon;
              const href = project.href || "#projects";
              const external = href.startsWith("http");

              return (
                <motion.a
                  key={`${project.title}-${index}`}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="featured-card"
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="featured-card-top">
                    <div>
                      <p className="featured-card-type">{project.type}</p>
                      <h3>{project.title}</h3>
                    </div>

                    <div className="featured-card-icon">
                      <Icon size={18} style={{ color: project.accent }} />
                    </div>
                  </div>

                  <p className="featured-card-copy">{project.description}</p>

                  <div className="featured-card-link">
                    <span>Explore</span>
                    <ArrowUpRight size={15} />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}