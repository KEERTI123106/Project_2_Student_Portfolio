import React from "react";
function About() {
  return (
    <section id="about" className="section">
      <p className="section-label">GET TO KNOW ME</p>
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-content">
        <div className="about-text">
          <h3>Student | Developer | Problem Solver</h3>

          <p>
            I am a Computer Science and Engineering student at
            ABES Engineering College, Ghaziabad, with a strong
            interest in programming, data science and software
            development.
          </p>

          <p>
            I enjoy learning new technologies, developing projects
            and exploring how technology can solve real-world
            challenges. I am continuously improving my technical
            and communication skills.
          </p>

          <p>
            My goal is to become a skilled data scientist and
            contribute to meaningful technology-driven solutions.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <h3>9.37</h3>
            <p>First Year YGPA</p>
          </div>

          <div className="stat-card">
            <h3>100+</h3>
            <p>LeetCode Problems</p>
          </div>

          <div className="stat-card">
            <h3>3+</h3>
            <p>Project Experiences</p>
          </div>

          <div className="stat-card">
            <h3>∞</h3>
            <p>Learning Mindset</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;