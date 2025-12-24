import HeroSection from "./sections/HeroSection";
import AboutPage from "./about/AboutPage";
import ServicePage from "./service/ServicePage";
import ProjectPage from "./projects/ProjectPage";
import SkillPage from "./skills/SkillPage";
import ContactPage from "./contacts/ContactPage";

import BackToTop from "../components/arrowup/BackToTop"

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutPage />
      <ServicePage />
      <ProjectPage />
      <SkillPage />
      <ContactPage />

      < BackToTop/>
    </>
  );
};

export default HomePage;
