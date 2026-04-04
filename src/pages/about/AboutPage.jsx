// d:\projects\personal-portifolio\src\pages\about\AboutPage.jsx
import { motion } from "framer-motion";
import { Award, Briefcase, Heart, BookOpen } from "lucide-react";
import weldeamlakImg from "../../assets/images/weldeamlak.jpg";
import "./about.css";

const AboutPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="about-page section-container">
      <motion.div 
        className="about-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Image column */}
        <motion.div className="about-image-wrapper" variants={itemVariants}>
          <div className="img-frame">
            <img src={weldeamlakImg} alt="Weldemlak" className="about-img" />
            <div className="experience-badge glass">
              <span className="years">2+</span>
              <span className="text">Years of<br/>Experience</span>
            </div>
          </div>
        </motion.div>

        {/* Details content column */}
        <motion.div className="about-content" variants={itemVariants}>
          <div className="section-tag">About My Journey</div>
          <h2 className="premium-title">Crafting Scalable <span className="highlight-text">Digital Experiences</span></h2>
          
          <p className="about-description">
            I'm a Full-Stack Engineer based in Ethiopia, specializing in the MERN stack. 
            My background as a computer science graduate from Bahir Dar University has 
            provided me with a deep understanding of algorithmic efficiency and system architecture.
            <br /><br />
            I bridge the gap between complex backend logic and intuitive frontend design. 
            My philosophy is simple: <strong>Software should not only be functional but elegant and high-performing.</strong>
          </p>

          <div className="about-stats-grid">
            <div className="stat-item glass">
                <Award className="icon-p" size={24} />
                <div className="stat-info">
                    <h4>Excellence</h4>
                    <p>Clean Code Standards</p>
                </div>
            </div>
            <div className="stat-item glass">
                <Briefcase className="icon-p" size={24} />
                <div className="stat-info">
                    <h4>10+ Projects</h4>
                    <p>Successfully Delivered</p>
                </div>
            </div>
            <div className="stat-item glass">
                <Heart className="icon-p" size={24} />
                <div className="stat-info">
                    <h4>Passion</h4>
                    <p>Problem Solving</p>
                </div>
            </div>
            <div className="stat-item glass">
                <BookOpen className="icon-p" size={24} />
                <div className="stat-info">
                    <h4>Growth</h4>
                    <p>Continuous Learner</p>
                </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutPage;
