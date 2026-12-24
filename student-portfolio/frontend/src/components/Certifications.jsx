import React from "react";
function Certifications() {
  const certificates = [
    {
      name: "HackerRank C++ Certification",
      organization: "HackerRank"
    },
    {
      name: "Generative AI Badges",
      organization: "Google Cloud"
    },
    {
      name: "Problem Solving",
      organization: "LeetCode"
    },
    {
      name: "100+ Problems Solved",
      organization: "LeetCode"
    }
  ];

  return (
    <section id="certifications" className="section">
      <p className="section-label">MY ACHIEVEMENTS</p>

      <h2 className="section-title">
        Certifications & <span>Achievements</span>
      </h2>

      <div className="certificate-grid">
        {certificates.map((certificate) => (
          <div className="certificate-card" key={certificate.name}>
            <div className="certificate-icon">🏆</div>
            <h3>{certificate.name}</h3>
            <p>{certificate.organization}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;