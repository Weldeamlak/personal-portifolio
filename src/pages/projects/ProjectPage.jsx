import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import Card from "../../components/card/Card";
import Button from "../../components/button/Button";
import "./project.css";

/* images */
import taskImg from "../../assets/images/task-management-app.png";
import socialApiImg from "../../assets/images/social-media-api-backend.jpg";
import mobileBackendImg from "../../assets/images/mobile-app-backend-server.jpg";
import ecommerceImg from "../../assets/images/ecommerce-dashboard.png";
import analyticsImg from "../../assets/images/analytics-dashboard-charts.png";
import aiGeneratorImg from "../../assets/images/ai-content-generator-interface.png";

/* data */
const projectList = [
  {
    title: "Task Management App",
    description:
      "Collaborative task management tool with real-time updates and team features.",
    techstack: "React, Node.js, MongoDB, Express",
    stars: 15,
    views: 200,
    image: taskImg,
  },
  {
    title: "Social Media API",
    description:
      "Backend API powering posts, likes, follows, and authentication.",
    techstack: "Node.js, Express, MongoDB",
    stars: 24,
    views: 310,
    image: socialApiImg,
  },
  {
    title: "Mobile App Backend",
    description:
      "Scalable backend services for mobile applications.",
    techstack: "Node.js, JWT, MongoDB",
    stars: 18,
    views: 260,
    image: mobileBackendImg,
  },
  {
    title: "E-commerce Dashboard",
    description:
      "Admin dashboard for managing products, orders, and users.",
    techstack: "React, REST API",
    stars: 40,
    views: 520,
    image: ecommerceImg,
  },
  {
    title: "Analytics Dashboard",
    description:
      "Data visualization dashboard with charts and metrics.",
    techstack: "React, Recharts",
    stars: 30,
    views: 400,
    image: analyticsImg,
  },
  {
    title: "AI Content Generator",
    description:
      "AI-powered interface for generating digital content.",
    techstack: "React, OpenAI API",
    stars: 35,
    views: 480,
    image: aiGeneratorImg,
  },
];

const ProjectPage = () => {
  const [sortBy, setSortBy] = useState("recent");
  const [showAll, setShowAll] = useState(false);

  /* sorting */
  const sortedProjects = [...projectList].sort((a, b) =>
    sortBy === "stars" ? b.stars - a.stars : 0
  );

  /* visibility */
  const visibleProjects = showAll
    ? sortedProjects
    : sortedProjects.slice(0, 3);

  return (
    
      <section  id = "project" className="project-page">
        {/* Header */}
        <div className="project-header">
          <h1>Featured Projects</h1>

          <div className="project-actions">
            <Button
              variant={sortBy === "recent" ? "primary" : "outline"}
              onClick={() => setSortBy("recent")}
            >
              Recent
            </Button>

            <Button
              variant={sortBy === "stars" ? "primary" : "outline"}
              onClick={() => setSortBy("stars")}
            >
              Most Starred
            </Button>
          </div>
        </div>

        {/* Projects */}
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <Card
              key={index}
              title={project.title}
              image={project.image}
              footer={
                <div className="project-footer">
                  <div className="project-stats">
                    <span>⭐ {project.stars}</span>
                    <span>👁 {project.views}</span>
                  </div>

                  <div className="project-links">
                    <Button variant="outline">
                      <Github size={16} />
                      GitHub
                    </Button>

                    <Button variant="primary">
                      <ExternalLink size={16} />
                      Live Demo
                    </Button>
                  </div>
                </div>
              }
            >
              <p className="project-desc">{project.description}</p>
              <p className="project-tech">
                <strong>Tech:</strong> {project.techstack}
              </p>
            </Card>
          ))}
        </div>

        {/* Show more / less */}
        <div className="project-toggle">
          <Button
            variant="outline"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show Fewer Projects" : "View More Projects"}
          </Button>
        </div>
      </section>
    
  );
};

export default ProjectPage;
