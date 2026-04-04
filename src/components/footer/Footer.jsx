// d:\projects\personal-portifolio\src\components\footer\Footer.jsx
import React from "react";
import { ArrowUp, Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";
import { ROUTES } from "../../constants/routes";
import logo from "../../assets/logo/logo.jpg";
import "./footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer glass">
      <div className="footer-container section-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logo} alt="Logo" className="footer-logo-img" />
            <span className="brand-name">Weldeamlak</span>
          </div>
          <p className="footer-description">
            Developing high-performance digital ecosystems with a focus on 
            scalability, security, and exceptional user experiences.
          </p>
          <div className="footer-social-icons">
              <a href="https://github.com/Weldeamlak" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="mailto:weldeamlak12@gmail.com" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>

        <div className="footer-links-grid">
            <div className="footer-link-group">
                <h4>Navigation</h4>
                <ul>
                    <li><a href={ROUTES.HOME}>Home</a></li>
                    <li><a href={ROUTES.ABOUT}>About Journey</a></li>
                    <li><a href={ROUTES.PROJECT}>Portfolio</a></li>
                    <li><a href={ROUTES.DASHBOARD}>Dashboard</a></li>
                </ul>
            </div>

            <div className="footer-link-group">
                <h4>Services</h4>
                <ul>
                    <li><a href={ROUTES.SERVICE}>Web Engineering</a></li>
                    <li><a href={ROUTES.SERVICE}>API Architecture</a></li>
                    <li><a href={ROUTES.SERVICE}>Cloud Strategy</a></li>
                    <li><a href={ROUTES.CONTACT}>Consultation</a></li>
                </ul>
            </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner section-container">
            <p>© {new Date().getFullYear()} Weldeamlak. Built with <Heart size={14} className="icon-heart" /> in Ethiopia.</p>
            <button className="btn-back-to-top glass" onClick={scrollToTop} aria-label="Back to top">
                <span>Scroll to Top</span>
                <ArrowUp size={18} />
            </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
