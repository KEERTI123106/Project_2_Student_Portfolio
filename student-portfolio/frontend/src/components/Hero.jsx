import React from "react";
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="tagline">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Keerti Sharma</span>
        </h1>

        <h2>
          B.Tech CSE Student | Aspiring Data Scientist
        </h2>

        <p className="hero-description">
          I am passionate about technology, programming and
          solving real-world problems through innovative solutions.
          Currently exploring Data Science, Python and Full Stack
          Development.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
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
        </div>
      </div>

      <div className="hero-image">
        <div className="profile-circle">
          <div className="profile-initials">KS</div>
        </div>
        <p>Learning • Building • Growing</p>
      </div>
    </section>
  );
}

export default Hero;