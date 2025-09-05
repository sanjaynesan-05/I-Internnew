import React from "react";
import "../App.css";
import "../iintern-theme.css";
import "./BlogPage.css";
const blogs = [
  {
    title: "How to Land Your First Internship",
    description: "Tips and strategies for students seeking their first internship experience.",
    url: "https://example.com/blog/first-internship",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Resume Building for Interns",
    description: "A guide to crafting a resume that stands out for internship applications.",
    url: "https://example.com/blog/resume-building",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Interview Preparation Hacks",
    description: "Essential interview tips for students and freshers.",
    url: "https://example.com/blog/interview-hacks",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Top Internship Platforms in 2025",
    description: "Explore the best platforms to find internships in 2025.",
    url: "https://example.com/blog/internship-platforms",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
  }
];

const BlogPage = () => {
  return (
    <div className="container blog-page" style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h2 className="theme-heading" style={{ textAlign: "center", marginBottom: "32px" }}>I-Intern Blog Space</h2>
      <div className="blog-list" style={{ display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "center" }}>
        {blogs.map((blog, idx) => (
          <div
            key={idx}
            className="blog-card theme-card"
            style={{
              width: "320px",
              background: "var(--card-bg, #fff)",
              borderRadius: "16px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.2s",
              overflow: "hidden"
            }}
            onClick={() => window.open(blog.url, "_blank")}
          >
            <img src={blog.image} alt={blog.title} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
            <div style={{ padding: "18px" }}>
              <h3 style={{ marginBottom: "10px", color: "var(--primary-color, #1e293b)" }}>{blog.title}</h3>
              <p style={{ color: "var(--text-secondary, #64748b)", fontSize: "15px" }}>{blog.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
