import React, { useState, useContext, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { Sun, Moon } from "lucide-react";

/* Ensure theme variables and global utilities are loaded first */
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
    { label: "Service", route: ROUTES.SERVICE, sectionId: "service" },
    { label: "Project", route: ROUTES.PROJECT, sectionId: "project" },
    { label: "Skill", route: ROUTES.SKILL, sectionId: "skill" },
    { label: "Contact", route: ROUTES.CONTACT, sectionId: "contact" },
  ];

  const goToSection = (sectionId, route) => {
    // If not on home, navigate first then scroll after a short delay
    if (location.pathname !== ROUTES.HOME) {
      navigate(ROUTES.HOME);
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(sectionId);
      }, 120);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
    setIsOpen(false);
  };

  // Update activeSection based on scroll when on home
  useEffect(() => {
    if (location.pathname !== ROUTES.HOME) {
      setActiveSection(null);
      return;
    }

    const observedIds = navItems.map((n) => n.sectionId).filter(Boolean);
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const handleScroll = () => {
      const scrollPos = window.scrollY || window.pageYOffset;
      const offset = 200; // Offset for triggering the active state
      let foundId = null;

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const rect = el.getBoundingClientRect();
        const elTop = rect.top + scrollPos;
        const elBottom = elTop + el.offsetHeight;

        if (scrollPos >= elTop - offset && scrollPos < elBottom - offset) {
          foundId = observedIds[i];
          break;
        }
      }

      setActiveSection(foundId);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname, navItems]);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        <div className="logo">
          <NavLink
            to={ROUTES.HOME}
            onClick={() => goToSection("home", ROUTES.HOME)}
          >
            <img src={logoImg} alt="WM Logo" className="logo-img" />
          </NavLink>
        </div>

        <button
          className="mobile-toggle"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((s) => !s)}
        >
          <span className="hamburger" />
        </button>

        <div className="links">
          <ul className={`nav-list ${isOpen ? "open" : ""}`}>
            {navItems.map((link) => (
              <li className="nav-item" key={link.label}>
                <a
                  href={link.sectionId ? `#${link.sectionId}` : link.route}
                  className={`nav-link ${
                    activeSection === link.sectionId ? "active" : ""
                  }`}
                  aria-current={
                    activeSection === link.sectionId ? "true" : undefined
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(link.sectionId || link.route, link.route);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="theme-toggle">
          <button aria-label="Toggle theme" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
