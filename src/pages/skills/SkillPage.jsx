// d:\projects\personal-portifolio\src\pages\skills\SkillPage.jsx
import { motion } from "framer-motion";
import { Code2, Server, Database, Settings, Cpu, Globe } from "lucide-react";
import "./skill.css";

const skillsData = [
  {
    title: "Frontend Development",
    icon: <Code2 size={24} />,
    description: "Building responsive, interactive, and user-centric interfaces.",
    skills: [
      { name: "React.js / Next.js", level: 92 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "CSS / Sass / Tailwind", level: 90 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend Systems",
    icon: <Server size={24} />,
    description: "Designing scalable server-side logic and robust APIs.",
    skills: [
      { name: "Node.js / Express", level: 88 },
      { name: "REST / GraphQL", level: 85 },
      { name: "Auth (JWT / OAuth)", level: 82 },
      { name: "Microservices", level: 75 },
    ],
  },
  {
    title: "Database Architectures",
    icon: <Database size={24} />,
    description: "Managing and optimizing data persistence layers.",
    skills: [
      { name: "MongoDB / Mongoose", level: 90 },
      { name: "PostgreSQL / MySQL", level: 78 },
      { name: "Redis Caching", level: 70 },
      { name: "Data Modeling", level: 85 },
    ],
  },
  {
    title: "Tools & Infrastructure",
    icon: <Settings size={24} />,
    description: "Streamlining development workflows and deployments.",
    skills: [
      { name: "Git / GitHub Actions", level: 90 },
      { name: "Docker / Containerization", level: 75 },
      { name: "AWS / Vercel / Heroku", level: 80 },
      { name: "Linux / Shell Scripting", level: 78 },
    ],
  },
];

const SkillPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skill" className="skill-page section-container">
      {/* Header */}
      <motion.div 
        className="skill-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="section-tag">Technical Arsenal</div>
        <h2 className="premium-title">Expertise & <span className="highlight-text">Toolbox</span></h2>
        <p className="skill-subtitle">
          A comprehensive collection of technologies I've mastered to build high-performance 
          web applications from the ground up.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <motion.div 
        className="skill-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skillsData.map((category, index) => (
          <motion.div 
            className="glass-card skill-card" 
            key={index}
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className="card-header-icon">
                {category.icon}
            </div>
            <h3>{category.title}</h3>
            <p className="category-desc">{category.description}</p>

            <div className="skill-items-container">
                {category.skills.map((skill, i) => (
                <div className="skill-item" key={i}>
                    <div className="skill-label">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                    </div>

                    <div className="progress-bar">
                    <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                        viewport={{ once: true }}
                    />
                    </div>
                </div>
                ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Experience Timeline or Summary (Optional Placeholder) */}
      <motion.div 
        className="skill-footer glass"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Cpu size={20} className="icon-p" />
        <p>Continuously expanding my knowledge in <span>AI-Driven Development</span> and <span>Cloud Native Architectures</span>.</p>
      </motion.div>
    </section>
  );
};

export default SkillPage;
