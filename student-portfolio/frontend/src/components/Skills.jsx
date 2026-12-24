import React from "react";
function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      skills: ["C++", "Python", "JavaScript"]
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "React.js", "Node.js", "Express.js"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "MySQL"]
    },
    {
      title: "Data Science",
      skills: ["Pandas", "NumPy", "Matplotlib", "Excel"]
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="section">
      <p className="section-label">WHAT I KNOW</p>

      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;