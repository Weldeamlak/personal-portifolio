// d:\projects\personal-portifolio\src\pages\service\ServicePage.jsx
import { motion } from "framer-motion";
import { Monitor, Server, Layers, Shield, Zap, Smartphone } from "lucide-react";
import "./service.css";

const services = [
  {
    icon: <Monitor size={32} />,
    title: "Frontend Engineering",
    description:
      "Crafting high-performance, accessible, and pixel-perfect user interfaces using React, Next.js, and modern CSS architectures.",
  },
  {
    icon: <Server size={32} />,
    title: "Backend Solutions",
    description:
      "Designing scalable Node.js architectures, RESTful APIs, and microservices with a focus on security and efficiency.",
  },
  {
    icon: <Smartphone size={32} />,
    title: "Mobile Optimization",
    description:
      "Ensuring seamless experiences across all devices through responsive design and progressive web application techniques.",
  },
  {
    icon: <Layers size={32} />,
    title: "Full-Stack Systems",
    description:
      "End-to-end development integrating robust databases (MongoDB/PostgreSQL) with dynamic frontend ecosystems.",
  },
  {
    icon: <Shield size={32} />,
    title: "Secure Architecture",
    description:
      "Implementing industry-standard authentication (JWT/OAuth) and data protection to ensure system integrity.",
  },
  {
    icon: <Zap size={32} />,
    title: "Performance Tuning",
    description:
      "Optimizing load times, database queries, and server response cycles for 99.9% efficiency and speed.",
  },
];

const ServicePage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <section id="service" className="service-page section-container">
      <motion.div 
        className="service-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="section-tag">Value Proposition</div>
        <h2 className="premium-title">Tailored <span className="highlight-text">Solutions</span></h2>
        <p className="service-subtitle">
          I provide expert-level engineering services to help startups and enterprises 
          scale their digital infrastructure and user engagement.
        </p>
      </motion.div>

      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {services.map((service, index) => (
          <motion.div 
            className="glass-card service-item" 
            key={index}
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
          >
            <div className="service-icon-wrapper">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ServicePage;
