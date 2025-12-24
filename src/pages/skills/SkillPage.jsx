// src/pages/SkillPage/SkillPage.jsx
import MainLayout from "../../layouts/MainLayout";
import "./skill.css";

const skillsData = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 85 },
      { name: "HTML & CSS", level: 90 },
      { name: "JavaScript (ES6+)", level: 88 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Express.js", level: 80 },
      { name: "Node.js", level: 85 },
      { name: "REST APIs", level: 82 },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 68 },
      
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 45 },
    ],
  },
];

const SkillPage = () => {
  return (
    
      <section id="skill" className="skill-page">
        {/* Header */}
        <div className="skill-header">
          <h1>Skills & Expertise</h1>
          <p>
            A comprehensive toolkit of technologies and frameworks I use to
            build scalable and reliable applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skill-grid">
          {skillsData.map((category, index) => (
            <div className="skill-card" key={index}>
              <h2>{category.title}</h2>

              {category.skills.map((skill, i) => (
                <div className="skill-item" key={i}>
                  <div className="skill-label">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    
  );
};

export default SkillPage;
