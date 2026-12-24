import React from "react";
function Footer() {
  return (
    <footer className="footer">
      <h3>Keerti<span>.</span></h3>

      <p>
        Building skills, creating projects and growing every day.
      </p>

      <p className="copyright">
        © {new Date().getFullYear()} Keerti Sharma.
        All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;