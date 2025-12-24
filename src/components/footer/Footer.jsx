import React from "react";
import { ArrowUp, Github, Linkedin, Twitter } from "lucide-react";
import { ROUTES } from "../../constants/routes";
import logo from "../../assets/logo/logo.jpg";
import "./footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={logo} alt="Logo" className="footer-logo-img" />
          <p className="footer-description">
            Full-stack developer building scalable, secure, and <br />
            high-performance applications.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href={ROUTES.HOME}>Home</a></li>
            <li><a href={ROUTES.ABOUT}>About</a></li>
            <li><a href={ROUTES.PROJECT}>Projects</a></li>
            <li><a href={ROUTES.CONTACT}>Contact</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h4>Follow</h4>
          <ul>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github size={18} /> GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} /> LinkedIn
              </a>
            </li>
            <li>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter size={18} /> Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Weldeamlak. All rights reserved.</p>
        <button onClick={scrollToTop} aria-label="Back to top">
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
