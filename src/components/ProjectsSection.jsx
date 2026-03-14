import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

function ProjectPill({ children }) {
  return <span className="project-pill">{children}</span>;
}

export default function ProjectsSection({
  projectFilters,
  portfolioFilter,
  setPortfolioFilter,
  filteredProjects,
}) {
  return (
    <section className="projects-section" id="projects">
      <div className="section-shell">
        <div className="section-intro">
          <p className="section-label">Projects and business builds</p>
          <h2>A broad view of the things I can build, support, and improve.</h2>
          <p>
            This section is meant to stay open enough for different visitors to recognise where I
            can help, whether they are looking for product QA, a Shopify store, a website, a
            dashboard, or a custom AI idea.
          </p>
        </div>

        <div className="project-filter-row">
          {projectFilters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              className={`project-filter-btn ${
                portfolioFilter === filter.key ? "is-active" : ""
              }`}
              onClick={() => setPortfolioFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid-block">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                className="project-card premium-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="project-top-row">
                  <div>
                    <div className="project-badge-row">
                      <span className="project-kind-badge">
                        {project.kind === "client" ? "Client" : "Build"}
                      </span>
                      {project.isNew ? (
                        <span className="project-new-badge">New</span>
                      ) : null}
                    </div>

                    <p className="project-type">{project.type}</p>
                    <h3>{project.title}</h3>
                    <p className="project-role">{project.role}</p>
                  </div>

                  <div className="project-icon-wrap">
                    <Icon size={20} style={{ color: project.accent }} />
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-pill-row">
                  {project.tags.map((tag) => (
                    <ProjectPill key={tag}>{tag}</ProjectPill>
                  ))}
                </div>

                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View repo <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}