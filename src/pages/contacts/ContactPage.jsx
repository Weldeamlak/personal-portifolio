// src/pages/ContactPage/ContactPage.jsx
import MainLayout from "../../layouts/MainLayout";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import "./contact.css";

const ContactPage = () => {
  return (
   
      <section id="contact" className="contact-page">
        {/* Header */}
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <p>
            Have a project in mind or want to collaborate?
            Let’s create something amazing together.
          </p>
        </div>

        {/* Content */}
        <div className="contact-grid">
          {/* Form */}
          <form className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your name" required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your email" required />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                placeholder="Write your message..."
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="send-btn">
              Send Message
            </button>
          </form>

          {/* Info */}
          <div className="contact-info">
            <h2>Connect With Me</h2>
            <p>
              Feel free to reach out through any of these channels.
              I’m always open to new opportunities and collaborations.
            </p>

            <div className="info-item">
              <Mail size={18} />
              <span>weldeamlak12@gmail.com</span>
            </div>

            <div className="info-item">
              <MapPin size={18} />
              <span>Bahir Dar, Ethiopia</span>
            </div>

            <div className="info-item">
              <Phone size={18} />
              <span>Available for freelance & full-time</span>
            </div>

            {/* Social Icons */}
            <div className="social-row">
              <a href="#" aria-label="GitHub">
                <Github />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href="mailto:welde@example.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>
        </div>
      </section>
    
  );
};

export default ContactPage;
