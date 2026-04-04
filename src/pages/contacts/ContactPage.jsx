import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  MessageSquare,
  Globe,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import Button from "../../components/button/Button";
import "./contact.css";

const ContactPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100 } 
    }
  };

  return (
    <section id="contact" className="contact-page section-container">
      {/* Header */}
      <motion.div 
        className="contact-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-tag">Contact Me</span>
        <h2 className="premium-title">Let's Build Something <span className="highlight-text">Exceptional</span></h2>
        <p className="contact-subtitle">
          Have a project in mind or just want to say hello? I'm currently 
          <span className="availability-tag"> available for new opportunities</span>.
        </p>
      </motion.div>

      <div className="contact-grid">
        {/* Contact Info Column */}
        <motion.div 
            className="contact-info-column"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
          <motion.div className="info-card glass-card" variants={itemVariants}>
            <div className="info-card-header">
                <h3>Contact Details</h3>
                <p>Feel free to reach out through any of these channels.</p>
            </div>
            
            <div className="info-list">
              <div className="info-item-box">
                <div className="icon-wrapper primary"><Mail size={20} /></div>
                <div className="info-content">
                    <label>Email Address</label>
                    <a href="mailto:weldeamlak12@gmail.com">weldeamlak12@gmail.com</a>
                </div>
              </div>
              
              <div className="info-item-box">
                <div className="icon-wrapper secondary"><MapPin size={20} /></div>
                <div className="info-content">
                    <label>Base Location</label>
                    <p>Bahir Dar, Ethiopia (Global Delivery)</p>
                </div>
              </div>

              <div className="info-item-box">
                <div className="icon-wrapper accent"><Globe size={20} /></div>
                <div className="info-content">
                    <label>Primary Timezone</label>
                    <p>East Africa Time (GMT +3)</p>
                </div>
              </div>
            </div>

            <div className="social-connect">
              <label>Connect Socially</label>
              <div className="social-pill-row">
                <a href="https://github.com/Weldeamlak" target="_blank" rel="noopener noreferrer" className="social-pill glass">
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/weldeamlak" target="_blank" rel="noopener noreferrer" className="social-pill glass">
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Contact Form Column */}
        <motion.div 
            className="contact-form-column"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
        >
          <div className="form-card-wrapper glass-card">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="form-title-group">
                    <MessageSquare className="title-icon" />
                    <h3>Direct Message</h3>
                  </div>
                  
                  <form className="contact-form-premium" onSubmit={handleSubmit}>
                    <div className="form-row-dual">
                      <div className="form-input-group">
                        <label>Your Name</label>
                        <input type="text" placeholder="John Doe" required />
                      </div>
                      <div className="form-input-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="john@example.com" required />
                      </div>
                    </div>

                    <div className="form-input-group">
                      <label>Project Subject</label>
                      <input type="text" placeholder="How can I help you?" required />
                    </div>

                    <div className="form-input-group">
                      <label>Your Message</label>
                      <textarea placeholder="Write your message here..." rows="4" required></textarea>
                    </div>

                    <Button 
                        type="submit" 
                        variant="primary" 
                        className="btn-submit-contact"
                        loading={isLoading}
                    >
                      {isLoading ? "Sending Arrival..." : "Send Message"}
                      {!isLoading && <Send size={18} />}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div 
                    key="success"
                    className="success-state"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                >
                  <div className="success-icon-wrapper">
                    <CheckCircle size={64} className="icon-success" />
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out, Weldeamlak. I've received your inquiry and will get back to you within 24 hours.</p>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsSubmitted(false)}
                    className="btn-reset"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPage;
