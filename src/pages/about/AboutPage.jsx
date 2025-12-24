import MainLayout from "../../layouts/MainLayout";
import weldeamlakImg from "../../assets/images/weldeamlak.jpg";
import "./about.css";

const AboutPage = () => {
  return (
    <section id="about" className="about-page">
      {/* Image column */}
      <div className="img">
        <img src={weldeamlakImg} alt="Weldemlak" />
      </div>

      {/* Details content column */}
      <div className="details-content">
        <div className="detail">
          <h1>About Me</h1>
          <p>
            I'm a full-stack developer from Bahir Dar University with a passion
            for building robust, scalable applications. My journey in tech has
            been driven by a desire to solve complex problems and create
            meaningful digital experiences.
            <br />
            <br />
            My technical philosophy centers on three pillars:{" "}
            <span>performance</span> , <span>scalability</span>, and{" "}
            <span>security</span>. I believe that great software is not just
            about features—it's about building systems that are reliable,
            maintainable, and user-centric.
            <br />
            <br />
            Whether working on frontend interfaces or backend infrastructure,
            I'm committed to writing clean, efficient code and staying current
            with modern development practices.
          </p>
        </div>

        <div className="features">
          <div className="project">
            <span>10+</span>Projects
          </div>
          <div className="experience">
            <span>2+</span>Years Exp
          </div>
          <div className="dedication">
            <span>100%</span>Dedicated
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
