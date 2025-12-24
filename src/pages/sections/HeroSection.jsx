// src/pages/HomePage.jsx
import { ArrowRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import "./hero.css";
import weldeImg from "../../assets/images/welde.jpg";
import { ROUTES } from "../../constants/routes";

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    const offset = 80; // adjust if you have a fixed navbar height
    const el = document.getElementById(id);
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const goToOrScroll = (sectionId, route) => {
    if (location.pathname !== ROUTES.HOME) {
      navigate(ROUTES.HOME);
      setTimeout(() => scrollToSection(sectionId), 120);
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleViewWork = () => {
    goToOrScroll("project", ROUTES.PROJECT);
  };

  const handleContact = () => {
    goToOrScroll("contact", ROUTES.CONTACT);
  };

  return (
    <section id="home" className="hero-section">
      <div className="intro">
        <h1>HI, I'm Weldeamlak</h1>
        <h3>Aspiring MERN Stack Developer</h3>
        <p>
          I'm a passionate developer learning to build dynamic and responsive web applications using the MERN stack. I focus on writing clean, maintainable code and continuously improving my understanding of performance, scalability, and security best practices.
        </p>

        <div className="cta">
          <button className="btn-primary" onClick={handleViewWork}>
            View my work
            <span className="btn-icon">
              <ArrowRight size={18} />
            </span>
          </button>

          <button className="btn-outline" onClick={handleContact}>
            Contact me
          </button>
        </div>
      </div>

      <div className="img">
        <img src={weldeImg} alt="Weldeamlak" />
      </div>
    </section>
  );
};

export default HomePage;
