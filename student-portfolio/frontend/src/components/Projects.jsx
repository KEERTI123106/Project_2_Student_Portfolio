import React from "react";
function Projects() {
  const projects = [
    {
      title: "Market Basket Analysis",
      category: "Data Analytics",
      description:
        "A supermarket analytics project that identifies frequently purchased product combinations and customer purchasing patterns using association analysis.",
      tech: ["Python", "Excel", "Power BI"],
      github:
        "https://github.com/KEERTI123106/Market-Basket-Analysis"
    }
  ];

  return (
    <section id="projects" className="section">
      <p className="section-label">MY WORK</p>

      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project.title}>
            <div className="project-number">
              0{index + 1}
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="skill-tags">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;