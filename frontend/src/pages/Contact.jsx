import React from "react";
import { motion } from "framer-motion";
import { Mail, User, MessageCircle } from "lucide-react";
import { Button } from "../components/ui/Button";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-header">
            <span className="contact-icon">
              <MessageCircle size={40} />
            </span>
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-subtitle">
              We'd love to hear from you! Feel free to reach out with any questions, suggestions, or feedback.
            </p>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                <User size={18} style={{ marginRight: 8 }} /> Name
              </label>
              <input className="form-control" type="text" id="name" placeholder="Enter your name" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                <Mail size={18} style={{ marginRight: 8 }} /> Email
              </label>
              <input className="form-control" type="email" id="email" placeholder="Enter your email" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">
                Subject
              </label>
              <input className="form-control" type="text" id="subject" placeholder="Enter the subject" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">
                Message
              </label>
              <textarea className="form-control" id="message" rows={5} placeholder="Enter your message" />
            </div>
            <Button className="contact-btn" type="submit">
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
