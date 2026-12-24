
import React, { useState } from "react";

const projects = [
  {
    number: "01",
    title: "Market Basket Analysis",
    category: "DATA ANALYTICS",
    description:
      "A supermarket analytics project that discovers frequently purchased product combinations and customer buying patterns.",
    tech: ["Python", "Power BI", "Excel"],
    github: "https://github.com/KEERTI123106/Market-Basket-Analysis",
    demo: "#contact"
  }
];

const skills = [
  { icon: "⌘", name: "C++", type: "Programming" },
  { icon: "🐍", name: "Python", type: "Programming" },
  { icon: "🌐", name: "HTML & CSS", type: "Frontend" },
  { icon: "⚡", name: "JavaScript", type: "Frontend" },
  { icon: "⚛", name: "React.js", type: "Frontend" },
  { icon: "▣", name: "Node.js", type: "Backend" },
  { icon: "◈", name: "Express.js", type: "Backend" },
  { icon: "🍃", name: "MongoDB", type: "Database" },
  { icon: "📊", name: "Power BI", type: "Analytics" },
  { icon: "▤", name: "Excel", type: "Analytics" },
  { icon: "🐼", name: "Pandas", type: "Data Science" },
  { icon: "∑", name: "NumPy", type: "Data Science" }
];

const certificates = [
  {
    title: "CodeChef Certification",
    issuer: "CodeChef",
    image: "/certificates/CodeChefBadge (1).png",
  },
  {
    title: "Badge for Large Language Models Introduction",
    issuer: "IBM SkillsBuild",
    image: "/certificates/Digital Sticker_Introduction to Large Language Models.png",
  },
  {
    title:"Decode SIH 2026 Hackathon",
    issuer: "OSCode",
    image: "/certificates/keerti1206gmail.com_page-0001.png",
  },
  {
    title: "Python Coder Certification",
    issuer: "Kaggle",
    image: "/certificates/Python Coder.png",
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Certificates", "#certifications"],
    ["Contact", "#contact"]
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send message.");
      }

      setStatus("✓ Your message has been sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus("✕ " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          K<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map(([name, link]) => (
            <a
              href={link}
              key={name}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}
          <a href="/resume.pdf" download className="nav-resume">
            Resume ↓
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero section-container">
        <div className="hero-content">
          <div className="availability">
            <span className="online-dot"></span>
            OPEN TO LEARNING & OPPORTUNITIES
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            Keerti <span>Sharma.</span>
          </h1>

          <h2>
            Student <span className="gradient-text">|</span> Developer
            <span className="gradient-text"> | </span>
            Data Science Enthusiast
          </h2>

          <p className="hero-description">
            I transform ideas into meaningful digital experiences.
            Passionate about technology, data science and building
            solutions that make a difference.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="/resume.pdf" download className="button button-outline">
              Download CV ↓
            </a>
          </div>

          <div className="social-actions">
            <a
              href="https://github.com/KEERTI123106"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="#contact">Let's Connect ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-card">
            <div className="profile-avatar">KS</div>
            <div className="profile-caption">
              <span>CREATIVE MINDSET</span>
              <h3>Learning. Building. Growing.</h3>
            </div>
          </div>

          <div className="floating-card floating-top">
            <span>💻</span> Developer
          </div>
        
          <div className="floating-card floating-bottom">
            <span>📊</span> Data Enthusiast
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </a>
      </section>

      {/* STATS */}
      <section className="stats-strip">
        <div><h3>9.37</h3><p>First Year YGPA</p></div>
        <div><h3>100+</h3><p>LeetCode Problems</p></div>
        <div><h3>3+</h3><p>Projects & Experiences</p></div>
        <div><h3>∞</h3><p>Learning Mindset</p></div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-container content-section">
        <div className="section-heading">
          <span>01 — ABOUT ME</span>
          <h2>A little about <em>myself.</em></h2>
          <p>Getting to know the person behind the code.</p>
        </div>

        <div className="about-layout">
          <div className="about-visual">
            <div className="about-monogram">KS</div>
            <div className="about-visual-label">
              <span>BASED IN INDIA</span>
              <strong>Computer Science Student</strong>
            </div>
          </div>

          <div className="about-info">
            <h3>Curious mind. Creative approach. Continuous growth.</h3>

            <p>
              I'm a B.Tech Computer Science and Engineering student
              at ABES Engineering College, Ghaziabad. I enjoy exploring
              programming, data science and full-stack development.
            </p>

            <p>
              From solving coding problems to developing practical
              projects, I believe in learning by building. I am
              continuously improving my technical and communication
              skills.
            </p>

            <p>
              My long-term goal is to become a skilled data scientist
              and contribute to impactful, technology-driven solutions.
            </p>

            <a href="#contact" className="text-link">
              Let's work together <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="content-section alternate-bg">
        <div className="section-container">
          <div className="section-heading">
            <span>02 — MY TOOLKIT</span>
            <h2>Skills & <em>technologies.</em></h2>
            <p>Technologies I use and continue to explore.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <div className="skill-icon">{skill.icon}</div>
                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.type}</p>
                </div>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-container content-section">
        <div className="section-heading">
          <span>03 — SELECTED WORK</span>
          <h2>Things I've <em>built.</em></h2>
          <p>A selection of projects, experiments and ideas.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-art">
                <div className="project-art-circle">
                  {project.number === "01" ? "📊" :
                   project.number === "02" ? "👁️" : "🏥"}
                </div>
                <span>PROJECT / {project.number}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-button"
                >
                  GitHub <span>↗</span>
                </a>
                <a href={project.demo} className="project-button project-demo">
                  Explore <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="content-section alternate-bg">
        <div className="section-container">
          <div className="section-heading">
            <span>04 — MILESTONES</span>
            <h2>Learning & <em>achievements.</em></h2>
            <p>Every milestone is another step forward.</p>
          </div>

          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <div className="certificate-card" key={certificate.title}>
                <div className="certificate-icon">{certificate.icon}</div>
                <div>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                </div>
                <span className="certificate-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-container content-section">
        <div className="section-heading">
          <span>05 — GET IN TOUCH</span>
          <h2>Let's create something <em>great.</em></h2>
          <p>Have an opportunity, idea or collaboration in mind?</p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <h3>Let's start a conversation.</h3>
            <p>
              I'm always interested in connecting with people,
              exploring opportunities and working on meaningful ideas.
            </p>

            <a href="mailto:your-email@example.com" className="contact-detail">
              ✉ <span>myemail@example.com</span>
            </a>

            <a
              href="https://github.com/KEERTI123106"
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              ◈ <span>GitHub Profile ↗</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              in <span>LinkedIn ↗</span>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                maxLength={80}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>

            <input
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              maxLength={120}
              required
            />

            <textarea
              name="message"
              placeholder="Tell me about your idea..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              maxLength={2000}
              required
            />

            <button type="submit" disabled={loading} className="button button-primary">
              {loading ? "Sending..." : "Send Message ↗"}
            </button>

            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <a href="#home" className="brand">K<span>.</span></a>
          <p>Designed & developed with curiosity and code.</p>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Keerti Sharma. All rights reserved.</p>
          <p>Made with React & MERN Stack.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;