import React, { useState, useContext, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { Sun, Moon, LayoutDashboard, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import "../../styles/variable.css";
import "../../styles/global.css";
import "./navbar.css";
import { ThemeContext } from "../../context/ThemeContext";

/* Import logo image */
import logoImg from "../../assets/logo/logo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", route: ROUTES.HOME, sectionId: "home" },
    { label: "About", route: ROUTES.ABOUT, sectionId: "about" },
    { label: "Services", route: ROUTES.SERVICE, sectionId: "service" },
    { label: "Projects", route: ROUTES.PROJECT, sectionId: "project" },
    { label: "Skills", route: ROUTES.SKILL, sectionId: "skill" },
    { label: "Contact", route: ROUTES.CONTACT, sectionId: "contact" },
  ];

  const goToSection = (sectionId, route) => {
    setIsOpen(false);
    if (location.pathname !== ROUTES.HOME) {
      navigate(ROUTES.HOME);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const offset = 80;
          const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
        setActiveSection(sectionId);
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    if (location.pathname !== ROUTES.HOME) {
      setActiveSection(null);
      return;
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      const sections = navItems.map(item => document.getElementById(item.sectionId)).filter(Boolean);
      
      let currentSection = "home";
      sections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav className="navbar glass" role="navigation">
      <div className="navbar-inner section-container" style={{ padding: '0 20px' }}>
        <div className="logo">
          <NavLink to={ROUTES.HOME} onClick={() => goToSection("home", ROUTES.HOME)}>
            <img src={logoImg} alt="WM Logo" className="logo-img" />
          </NavLink>
        </div>

        {/* Desktop Links */}
        <div className="desktop-nav">
          <ul className="nav-list">
            {navItems.map((link) => (
              <li key={link.label}>
                <button
                  className={`nav-link ${activeSection === link.sectionId ? "active" : ""}`}
                  onClick={() => goToSection(link.sectionId, link.route)}
                >
                  {link.label}
                  {activeSection === link.sectionId && (
                    <motion.div layoutId="activeNav" className="nav-underline" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <NavLink to={ROUTES.DASHBOARD} className="btn-dashboard-nav" title="Dashboard">
               <LayoutDashboard size={20} />
               <span>Dash</span>
            </NavLink>
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="mobile-actions">
           <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="mobile-drawer glass"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
          >
            <ul className="mobile-nav-list">
              {navItems.map((link) => (
                <li key={link.label}>
                  <button onClick={() => goToSection(link.sectionId, link.route)}>
                    {link.label}
                  </button>
                </li>
              ))}
              <hr />
              <li>
                <NavLink to={ROUTES.DASHBOARD} onClick={() => setIsOpen(false)}>
                  <LayoutDashboard size={20} /> Dashboard
                </NavLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
