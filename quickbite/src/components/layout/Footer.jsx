import React from "react";

const Footer = () => {
  return (
    <footer className="qb-footer">
      <div className="qb-footer-content">
        <h3>QuickBite</h3>
        <p>The fastest way to satisfy your cravings.</p>

        <div className="qb-footer-links">
          <a href="#">About</a>
          <a href="#">Help</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>

        <p className="qb-footer-copy">
          © {new Date().getFullYear()} QuickBite. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
