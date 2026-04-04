import { useState, useMemo } from "react";
import { Github, ExternalLink, Star, GitBranch, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useGitHubRepos } from "../../hooks/useGitHubRepos";
import Card from "../../components/card/Card";
import Button from "../../components/button/Button";

// Project Images
import imgSkillhub from "../../assets/images/ecommerce-dashboard.png";
import imgLifeboard from "../../assets/images/analytics-dashboard-charts.png";
import imgPortfolio from "../../assets/images/task-management-app.png";
import imgTodo from "../../assets/images/todo.png";

import "./project.css";

const PREDEFINED_PROJECTS = [
  {
    id: "life-dashboard",
    title: "Life Dashboard Full-Stack",
    description: "A comprehensive life-tracking, productivity, and analytics dashboard. This is a decoupled MERN stack application featuring complex state management and a robust API structure.",
    repoKeys: ["life-dashboard-client", "life-dashboard-server"],
    image: imgLifeboard,
  },
  {
    id: "skillhub",
    title: "SkillHub Platform",
    description: "An advanced Learning Management System with user roles, course creations, interactive assignments, and media handling through Cloudinary.",
    repoKeys: ["skillhub"],
    image: imgSkillhub,
  },
  {
    id: "todo-mern",
    title: "MERN To-Do Application",
    description: "A full-stack task management utility emphasizing CRUD operations, JWT authentication, and responsive design patterns.",
    image: imgTodo,
    repoKeys: ["todo-mern-app"],
  },
  {
    id: "portfolio",
    title: "Premium Digital Portfolio",
    description: "The application you are currently viewing. Focuses on high-end glassmorphic UI, dynamic Framer Motion animations, and real-time GitHub integration.",
    image: imgPortfolio,
    repoKeys: ["personal-portifolio"],
  }
];

const ProjectPage = () => {
  const { repos, loading, error } = useGitHubRepos();
  const [sortBy, setSortBy] = useState("stars");
  const [showAll, setShowAll] = useState(false);

  /* sorting & filtering */
  const processedProjects = useMemo(() => {
    if (!repos) return [];
    
    const builtProjects = PREDEFINED_PROJECTS.map(proj => {
      // Find matching repos from the github fetch
      const matchedRepos = proj.repoKeys.map(key => repos.find(r => r.name === key)).filter(Boolean);

      // Aggregate stats (combine stars/forks of client & server)
      const stars = matchedRepos.reduce((acc, r) => acc + r.stargazers_count, 0);
      const forks = matchedRepos.reduce((acc, r) => acc + r.forks_count, 0);
      const latestUpdate = matchedRepos.length ? Math.max(...matchedRepos.map(r => new Date(r.pushed_at).getTime())) : 0;
      
      const urls = matchedRepos.map(r => r.html_url);
      const language = matchedRepos.length && matchedRepos[0].language ? matchedRepos[0].language : "TypeScript"; 
      
      return {
        ...proj,
        stars,
        forks,
        updatedAt: latestUpdate,
        githubUrls: urls,
        language,
      };
    });

    return builtProjects.sort((a, b) => {
      if (sortBy === "stars") return b.stars - a.stars;
      if (sortBy === "recent") return b.updatedAt - a.updatedAt;
      return 0;
    });
  }, [repos, sortBy]);

  /* visibility */
  const visibleProjects = showAll
    ? processedProjects
    : processedProjects.slice(0, 6);

  if (loading) {
    return (
      <div className="loading-container">
        <Loader2 className="animate-spin" size={48} />
        <p>Fetching latest projects from GitHub...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>Oops! Failed to load projects. Please check your connection.</p>
      </div>
    );
  }

  return (
    <section id="project" className="project-page section-container">
      {/* Header */}
      <motion.div 
        className="project-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="header-title-group">
          <h2 className="premium-title">Featured <span className="highlight-text">Engineering Work</span></h2>
          <p className="project-subtitle">
            A collection of my open-source projects and experiments, fetched directly from GitHub.
          </p>
        </div>

        <div className="project-actions">
          <Button
            variant={sortBy === "stars" ? "primary" : "outline"}
            onClick={() => setSortBy("stars")}
            className="btn-premium-toggle"
          >
            Most Starred
          </Button>

          <Button
            variant={sortBy === "recent" ? "primary" : "outline"}
            onClick={() => setSortBy("recent")}
            className="btn-premium-toggle"
          >
            Recently Updated
          </Button>
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card
                className="glass-card project-card"
                title={project.title}
                image={project.image}
                footer={
                  <div className="project-footer">
                    <div className="project-stats">
                      <span title="Aggregate Stars">
                        <Star size={14} className="icon-star" /> {project.stars}
                      </span>
                      <span title="Aggregate Forks">
                        <GitBranch size={14} className="icon-branch" /> {project.forks}
                      </span>
                    </div>

                    <div className="project-links">
                      {project.githubUrls.map((url, i) => (
                        <a 
                          key={i}
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-icon-link"
                          title={project.repoKeys.length > 1 ? (i === 0 ? "Client Source" : "Server Source") : "View Source"}
                        >
                          <Github size={18} />
                        </a>
                      ))}
                    </div>
                  </div>
                }
              >
                <p className="repo-desc">
                  {project.description}
                </p>
                <div className="repo-meta">
                  {project.language && (
                    <span className="repo-lang">
                      <span className="lang-dot" style={{ backgroundColor: '#6366f1' }}></span>
                      {project.language}
                    </span>
                  )}
                  {project.updatedAt > 0 && (
                    <span className="repo-date">
                      Updated {new Date(project.updatedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Show more / less */}
      {processedProjects.length > 6 && (
        <motion.div 
          className="project-toggle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Button
            variant="outline"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-outline-premium"
          >
            {showAll ? "Show Fewer Projects" : `View All Projects (${processedProjects.length})`}
          </Button>
        </motion.div>
      )}
    </section>
  );
};

export default ProjectPage;
