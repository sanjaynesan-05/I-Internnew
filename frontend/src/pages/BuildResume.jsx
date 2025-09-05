import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card, Alert } from "react-bootstrap";
import "./BuildResume.css";
import { generateResumePdf } from "../api";

const BuildResume = () => {
  // State for form data
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    links: "",
    objective: "",
    education: { degree: "", institution: "", duration: "", cgpa: "", location: "" },
    techSkills: { programming: "", frameworks: "", tools: "", security: "" },
    softSkills: "",
    projects: [{ name: "", duration: "", tools: "", description: "" }],
    experience: [{ role: "", company: "", duration: "", responsibilities: "" }],
    certifications: [{ name: "", issuer: "", date: "" }],
    languages: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Wizard step tracking
  const steps = [
    "Contact",
    "Objective",
    "Education",
    "Technical Skills",
    "Soft Skills",
    "Projects",
    "Experience",
    "Certifications",
    "Download",
  ];
  const [currentStep, setCurrentStep] = useState(0);

  // Handle field changes
  const handleChange = (e, section, index = null, field = null) => {
    const { name, value } = e.target;
    if (section === "education" || section === "techSkills") {
      setForm({ ...form, [section]: { ...form[section], [name]: value } });
    } else if (["projects", "experience", "certifications"].includes(section)) {
      const updated = [...form[section]];
      updated[index][field] = value;
      setForm({ ...form, [section]: updated });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const addSection = (section) => {
    const emptyEntry = {
      projects: { name: "", duration: "", tools: "", description: "" },
      experience: { role: "", company: "", duration: "", responsibilities: "" },
      certifications: { name: "", issuer: "", date: "" },
    }[section];
    setForm({ ...form, [section]: [...form[section], emptyEntry] });
  };

  // Generate PDF
  const handleGeneratePdf = async () => {
    setLoading(true);
    setError("");

    const resumeData = {
      personalInfo: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        githubLink: form.links,
        linkedinProfile: "",
      },
      objective: form.objective,
      education: [
        {
          degree: form.education.degree,
          college: form.education.institution,
          cgpa: form.education.cgpa,
          startDate: form.education.duration,
          endDate: "",
        },
      ],
      projects: form.projects.map((proj, index) => ({
        id: index.toString(),
        title: proj.name,
        description: proj.description,
        techStack: proj.tools ? proj.tools.split(",").map((t) => t.trim()) : [],
        githubLink: "",
      })),
      experience: form.experience.map((exp, index) => ({
        id: index.toString(),
        role: exp.role,
        company: exp.company,
        startDate: exp.duration,
        endDate: "",
        responsibilities: exp.responsibilities ? exp.responsibilities.split("\n") : [],
      })),
      skills: [
        ...form.techSkills.programming.split(","),
        ...form.techSkills.frameworks.split(","),
        ...form.techSkills.tools.split(","),
        ...form.techSkills.security.split(","),
        ...form.softSkills.split(","),
      ]
        .map((s) => s.trim())
        .filter((s) => s),
      certifications: form.certifications.map((cert, index) => ({
        id: index.toString(),
        name: cert.name,
        institution: cert.issuer,
        year: cert.date,
      })),
    };

    try {
      const pdfBlob = await generateResumePdf(resumeData);
      const url = window.URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = url;
      const fileName = form.fullName
        ? `${form.fullName.replace(" ", "_")}_Resume.pdf`
        : "resume.pdf";
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error generating PDF:", err);
      setError("Failed to generate PDF. Please ensure you are logged in and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Progress bar width
  const progressWidth = ((currentStep) / (steps.length - 1)) * 100;

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Build Your ATS-Friendly Resume</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      {/* Progress bar */}
      <div className="progress-container">
        <div className="progress" style={{ width: `${progressWidth}%` }}></div>
        {steps.map((step, index) => (
          <div
            key={index}
            className={`step ${
              index === currentStep
                ? "active"
                : index < currentStep
                ? "completed"
                : ""
            }`}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <div className="text-center mb-4">
        <strong>{steps[currentStep]}</strong>
      </div>

      <Form>
        {/* Step 0: Contact Info */}
        {currentStep === 0 && (
          <Card className="p-4 mb-4">
            <h5>1. Contact Information</h5>
            <Row>
              <Col>
                <Form.Control
                  name="fullName"
                  placeholder="Full Name"
                  onChange={handleChange}
                />
              </Col>
              <Col>
                <Form.Control
                  name="phone"
                  placeholder="Phone Number"
                  onChange={handleChange}
                />
              </Col>
            </Row>
            <Row className="mt-2">
              <Col>
                <Form.Control
                  name="email"
                  placeholder="Email ID"
                  onChange={handleChange}
                />
              </Col>
              <Col>
                <Form.Control
                  name="links"
                  placeholder="LinkedIn / GitHub URL"
                  onChange={handleChange}
                />
              </Col>
            </Row>
          </Card>
        )}

        {/* Step 1: Objective */}
        {currentStep === 1 && (
          <Card className="p-4 mb-4">
            <h5>2. Objective / Summary</h5>
            <Form.Control
              as="textarea"
              name="objective"
              rows={2}
              placeholder="A brief summary of your career goals (optional)"
              onChange={handleChange}
            />
          </Card>
        )}

        {/* Step 2: Education */}
        {currentStep === 2 && (
          <Card className="p-4 mb-4">
            <h5>3. Education</h5>
            <Row>
              <Col>
                <Form.Control
                  name="degree"
                  placeholder="Degree Name"
                  onChange={(e) => handleChange(e, "education")}
                />
              </Col>
              <Col>
                <Form.Control
                  name="institution"
                  placeholder="Institution"
                  onChange={(e) => handleChange(e, "education")}
                />
              </Col>
            </Row>
            <Row className="mt-2">
              <Col>
                <Form.Control
                  name="duration"
                  placeholder="Duration (e.g., 2021-2025)"
                  onChange={(e) => handleChange(e, "education")}
                />
              </Col>
              <Col>
                <Form.Control
                  name="cgpa"
                  placeholder="CGPA or Percentage"
                  onChange={(e) => handleChange(e, "education")}
                />
              </Col>
              <Col>
                <Form.Control
                  name="location"
                  placeholder="Location"
                  onChange={(e) => handleChange(e, "education")}
                />
              </Col>
            </Row>
          </Card>
        )}

        {/* Step 3: Technical Skills */}
        {currentStep === 3 && (
          <Card className="p-4 mb-4">
            <h5>4. Technical Skills (Comma-separated)</h5>
            <Form.Control
              className="mb-2"
              name="programming"
              placeholder="Programming Languages (e.g., Python, JavaScript)"
              onChange={(e) => handleChange(e, "techSkills")}
            />
            <Form.Control
              className="mb-2"
              name="frameworks"
              placeholder="Frameworks & Libraries (e.g., React, Node.js)"
              onChange={(e) => handleChange(e, "techSkills")}
            />
            <Form.Control
              className="mb-2"
              name="tools"
              placeholder="Tools & Platforms (e.g., Git, Docker, AWS)"
              onChange={(e) => handleChange(e, "techSkills")}
            />
            <Form.Control
              name="security"
              placeholder="Security/Domain Skills (e.g., SQL Injection, OWASP)"
              onChange={(e) => handleChange(e, "techSkills")}
            />
          </Card>
        )}

        {/* Step 4: Soft Skills */}
        {currentStep === 4 && (
          <Card className="p-4 mb-4">
            <h5>5. Soft Skills (Comma-separated)</h5>
            <Form.Control
              name="softSkills"
              placeholder="E.g., Communication, Teamwork, Problem Solving"
              onChange={handleChange}
            />
          </Card>
        )}

        {/* Step 5: Projects */}
        {currentStep === 5 && (
          <Card className="p-4 mb-4">
            <h5>6. Projects</h5>
            {form.projects.map((proj, idx) => (
              <div key={idx} className="mb-3 p-3 border rounded">
                <Form.Control
                  className="mb-2"
                  placeholder="Project Name"
                  value={proj.name}
                  onChange={(e) => handleChange(e, "projects", idx, "name")}
                />
                <Form.Control
                  className="mb-2"
                  placeholder="Duration / Hackathon"
                  value={proj.duration}
                  onChange={(e) => handleChange(e, "projects", idx, "duration")}
                />
                <Form.Control
                  className="mb-2"
                  placeholder="Technologies Used (Comma-separated)"
                  value={proj.tools}
                  onChange={(e) => handleChange(e, "projects", idx, "tools")}
                />
                <Form.Control
                  as="textarea"
                  placeholder="Project Description"
                  value={proj.description}
                  onChange={(e) => handleChange(e, "projects", idx, "description")}
                />
              </div>
            ))}
            <Button
              variant="outline-primary"
              onClick={() => addSection("projects")}
            >
              + Add Project
            </Button>
          </Card>
        )}

        {/* Step 6: Experience */}
        {currentStep === 6 && (
          <Card className="p-4 mb-4">
            <h5>7. Internships / Work Experience</h5>
            {form.experience.map((exp, idx) => (
              <div key={idx} className="mb-3 p-3 border rounded">
                <Form.Control
                  className="mb-2"
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => handleChange(e, "experience", idx, "role")}
                />
                <Form.Control
                  className="mb-2"
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => handleChange(e, "experience", idx, "company")}
                />
                <Form.Control
                  className="mb-2"
                  placeholder="Duration"
                  value={exp.duration}
                  onChange={(e) => handleChange(e, "experience", idx, "duration")}
                />
                <Form.Control
                  as="textarea"
                  placeholder="Key Responsibilities (one per line)"
                  value={exp.responsibilities}
                  onChange={(e) =>
                    handleChange(e, "experience", idx, "responsibilities")
                  }
                />
              </div>
            ))}
            <Button
              variant="outline-primary"
              onClick={() => addSection("experience")}
            >
              + Add Experience
            </Button>
          </Card>
        )}

        {/* Step 7: Certifications */}
        {currentStep === 7 && (
          <Card className="p-4 mb-4">
            <h5>8. Certifications</h5>
            {form.certifications.map((cert, idx) => (
              <div key={idx} className="mb-3 p-3 border rounded">
                <Form.Control
                  className="mb-2"
                  placeholder="Course Name"
                  value={cert.name}
                  onChange={(e) => handleChange(e, "certifications", idx, "name")}
                />
                <Form.Control
                  className="mb-2"
                  placeholder="Issuing Body"
                  value={cert.issuer}
                  onChange={(e) => handleChange(e, "certifications", idx, "issuer")}
                />
                <Form.Control
                  placeholder="Date"
                  value={cert.date}
                  onChange={(e) => handleChange(e, "certifications", idx, "date")}
                />
              </div>
            ))}
            <Button
              variant="outline-primary"
              onClick={() => addSection("certifications")}
            >
              + Add Certification
            </Button>
          </Card>
        )}

        {/* Step 8: Download */}
        {currentStep === 8 && (
          <div className="text-center mt-4">
            <Button
              variant="success"
              onClick={handleGeneratePdf}
              disabled={loading}
            >
              {loading ? "Generating PDF..." : "Download PDF Resume"}
            </Button>
          </div>
        )}

        {/* Navigation */}
        <div className="wizard-navigation">
          <Button
            variant="secondary"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            Back
          </Button>
          <Button
            variant="primary"
            disabled={currentStep === steps.length - 1}
            onClick={() => setCurrentStep(currentStep + 1)}
          >
            Next
          </Button>
        </div>
      </Form>
    </Container>
  );
};

export default BuildResume;
