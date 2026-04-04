import { ArrowRight, Github, Linkedin, Download, Star, Code2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import "./hero.css";
import weldeImg from "../../assets/images/welde.jpg";
import { ROUTES } from "../../constants/routes";

const HeroSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    const offset = 80;
    const el = document.getElementById(id);
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const goToOrScroll = (sectionId, route) => {
    if (location.pathname !== ROUTES.HOME) {
      navigate(ROUTES.HOME);
      setTimeout(() => scrollToSection(sectionId), 150);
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="home" className="hero-section section-container">
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-badge" variants={itemVariants}>
          <span className="badge-dot" />
          Available for New Projects
        </motion.div>
        
        <motion.h1 variants={itemVariants}>
          Helping Brands Build <span className="highlight-text">Premium</span> Digital Solutions
        </motion.h1>
        
        <motion.h3 variants={itemVariants}>
          Full-Stack Engineer & UI/UX Specialist
        </motion.h3>
        
        <motion.p className="hero-description" variants={itemVariants}>
          I'm <strong>Weldeamlak</strong>, a passionate software engineer specializing in building high-performance, 
          scalable applications using the MERN stack. My focus is on writing clean, maintainable code 
          that delivers exceptional user experiences.
        </motion.p>

        <motion.div className="hero-cta" variants={itemVariants}>
          <button className="btn-premium" onClick={handleViewWork}>
            Explore Projects
            <ArrowRight size={18} />
          </button>

          <button className="btn-outline-premium" onClick={handleContact}>
            Get in Touch
          </button>
        </motion.div>

        <motion.div className="hero-socials" variants={itemVariants}>
          <a href="https://github.com/Weldeamlak" target="_blank" rel="noopener noreferrer" title="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="/resume.pdf" download className="btn-resume">
            <Download size={16} /> Resume
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        className="hero-image-container"
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
      >
        <div className="image-blob glass">
          <img src={weldeImg} alt="Weldeamlak" className="hero-img" />
          <div className="floating-card glass top">
            <Star size={16} className="icon-gold" />
            <span>5+ Projects Completed</span>
          </div>
          <div className="floating-card glass bottom">
            <Code2 size={16} className="icon-blue" />
            <span>MERN Stack Expert</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
