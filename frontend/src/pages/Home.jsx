import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, FileText, MessageCircle, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/Button';
import TrendingCarousel from '../components/TrendingCarousel'; // Import the TrendingCarousel component
import './Home.css';

const Home = ({ user }) => {
  const navigate = useNavigate();
  // Removed automatic redirect so home page content and button logic works for all roles

  // ✅ Dynamic Hero Button Logic
  const handleHeroAction = () => {
    if (!user) {
      navigate("/login"); // OK Sign Up for Free
    } else if (user.role === "student") {
      navigate("/internships"); // OK Show Internship
    } else if (user.role === "employer") {
      navigate("/hire-interns"); // Hire Interns OK
    }
  };

  const getHeroButtonText = () => {
  if (!user) return "OK Sign Up for Free";
  if (user.role === "student") return "OK Show Internship";
  if (user.role === "employer") return "Hire Interns OK";
  };

  // Animation configs
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Based Skill Verification",
      description: "Showcase your skills with AI-driven testing and assessment."
    },
    {
      icon: FileText,
      title: "Personalized Resume Builder",
      description: "Create a standout resume with professional templates."
    },
    {
      icon: TrendingUp,
      title: "Internship Tracking System",
      description: "Track your applications and progress in one place."
    },
    {
      icon: MessageCircle,
      title: "24/7 Chat Assistance",
      description: "Get real-time support and guidance anytime."
    }
  ];

  const trendingInternships = [
    { title: "Software Developer Intern", company: "Google", location: "Remote", salary: "₹15,000/month" },
    { title: "Marketing Intern", company: "Amazon", location: "On-Site", salary: "₹12,000/month" },
    { title: "Data Science Intern", company: "Microsoft", location: "Hybrid", salary: "₹18,000/month" },
    { title: "Product Manager Intern", company: "Facebook", location: "Hybrid", salary: "₹20,000/month" },
    { title: "Graphic Design Intern", company: "Adobe", location: "Remote", salary: "₹12,000/month" },
    { title: "Data Analyst Intern", company: "Netflix", location: "On-Site", salary: "₹14,000/month" }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            <motion.h1 className="hero-title" variants={itemVariants}>
              Empowering Internships, Building <span className="hero-accent">Careers</span>
            </motion.h1>
            <motion.p className="hero-subtitle" variants={itemVariants}>
              Find your dream internship or hire skilled interns with ease through our intelligent platform.
            </motion.p>
            <motion.div className="hero-buttons" variants={itemVariants}>
              {!user && (
                <Button
                  variant="primary"
                  size="lg"
                  className="hero-btn-primary"
                  onClick={() => navigate("/login")}
                >
                  Sign Up for Free
                </Button>
              )}
              {user?.role === "student" && (
                <Button
                  variant="primary"
                  size="lg"
                  className="hero-btn-primary"
                  onClick={() => navigate("/internships")}
                >
                  Show Internship
                </Button>
              )}
              {user?.role === "employer" && (
                <Button
                  variant="primary"
                  size="lg"
                  className="hero-btn-primary"
                  onClick={() => navigate("/hire-interns")}
                >
                  Hire Interns
                </Button>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.h2 className="section-title" {...fadeIn}>
            Why Choose <span className="section-title-accent">I-Intern</span>
          </motion.h2>
          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {features.map((feature) => (
              <motion.div key={feature.title} className="feature-card" variants={itemVariants}>
                <div className="feature-icon">
                  <feature.icon size={32} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trending Internships Section */}
      <section className="internships-section">
        <div className="container">
          <motion.h2 className="section-title section-title-white" {...fadeIn}>
            Trending <span className="section-title-accent">Internships</span>
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <TrendingCarousel internships={trendingInternships} />
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.h2 className="cta-title" variants={itemVariants}>
              <span className="cta-accent">Ready to Start Your Journey?</span>
            </motion.h2>
            <motion.p className="cta-subtitle" variants={itemVariants}>
              Join I-Intern today to explore exciting internships and career opportunities that will shape your future.
            </motion.p>
            <motion.div className="cta-buttons" variants={itemVariants}>
              <button data-variant="primary" onClick={() => navigate("/login")}>
                Login
              </button>
              <button data-variant="secondary" onClick={() => navigate("/register-student")}>
                Register as Intern
              </button>
              <button data-variant="outline" onClick={() => navigate("/register-employer")}>
                Register as Employer
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
