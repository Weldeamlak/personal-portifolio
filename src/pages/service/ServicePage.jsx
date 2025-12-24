import MainLayout from "../../layouts/MainLayout";
import { Monitor, Server, Layers, Shield } from "lucide-react";
import "./service.css";

const services = [
  {
    icon: <Monitor size={36} />,
    title: "Frontend Development",
    description:
      "Building responsive, accessible, and performant user interfaces with modern frameworks and best practices.",
  },
  {
    icon: <Server size={36} />,
    title: "Backend API",
    description:
      "Designing and implementing robust server-side solutions with scalable architecture and clean code principles.",
  },
  {
    icon: <Layers size={36} />,
    title: "Full-Stack Integration",
    description:
      "Seamlessly connecting frontend and backend systems to create cohesive, end-to-end solutions.",
  },
  {
    icon: <Shield size={36} />,
    title: "System Optimization & Security",
    description:
      "Optimizing performance and implementing security best practices to protect your applications.",
  },
];

const ServicePage = () => {
  return (
    
      <section id = "service"className="service-page">
        <div className="service-header">
          <h1>Services</h1>
          <p>
            Comprehensive solutions tailored to bring your vision to life with
            cutting-edge technology and proven expertise.
          </p>
        </div>
        <div className="services-row">
          {services.map((service, index) => (
            <div className="service" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
    
  );
};

export default ServicePage;
