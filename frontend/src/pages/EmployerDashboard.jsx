import React, { useState, useEffect } from "react";
import { Row, Col, Card, Button, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaIndustry,
  FaUserTie,
  FaBriefcase,
  FaUsers,
  FaSearch,
  FaClipboardList,
} from "react-icons/fa";
import { fetchCurrentUser, fetchMyEmployerProfile } from "../api";
import "./EmployerDashboard.css";

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const [employerData, setEmployerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployerData = async () => {
      try {
        const userDetails = await fetchCurrentUser();
        const employerProfile = await fetchMyEmployerProfile();

        setEmployerData({
          companyName: employerProfile.company_name || "N/A",
          contactPerson: `${userDetails.first_name || ""} ${userDetails.last_name || ""}`.trim(),
          email: userDetails.email || "N/A",
          contactNumber: userDetails.phone_number || "N/A",
          website: employerProfile.website || "N/A",
          industry: employerProfile.industry || "N/A",
          address: userDetails.address || "N/A",
        });

      } catch (err) {
        console.error("Error fetching employer data:", err);
        setError("An error occurred while fetching employer data. Please log in again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployerData();
  }, []);

  if (loading) {
    return <div className="loading text-center p-5">Loading Dashboard...</div>;
  }

  if (error) {
    return <div className="error text-center p-5">{error}</div>;
  }
  
  if (!employerData) {
      return <div className="loading text-center p-5">No employer data found.</div>;
  }

  return (
    <div className="employer-dashboard">
      {/* Sidebar Navigation */}
      <div className="sidebar">
        <ListGroup variant="flush">
          {/* CORRECTED LINE BELOW */}
          <Button className="sidebar-btn" onClick={() => navigate("/employer/profile")}>
            <FaBuilding /> Company Profile
          </Button>
          <Button className="sidebar-btn" onClick={() => navigate("/post-internship")}>
            <FaBriefcase /> Post Internship
          </Button>
          <Button className="sidebar-btn" onClick={() => navigate("/employer/view-interns")}>
            <FaSearch /> Discover Interns
          </Button>
          <Button className="sidebar-btn" onClick={() => navigate("/hired-interns")}>
            <FaUsers /> Hired Interns
          </Button>
          <Button className="sidebar-btn" onClick={() => navigate("/employer/my-internships")}>
            <FaClipboardList /> Internship Applications
          </Button>
          <Button className="sidebar-btn">
            <FaPhone /> Support
          </Button>
        </ListGroup>
      </div>

      {/* Center Dashboard Content */}
      <div className="dashboard-content">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="employer-card shadow-lg" style={{ borderRadius: '22px', boxShadow: '0 8px 32px rgba(99,215,199,0.18)', background: '#fff', border: 'none', padding: '2rem 1.5rem' }}>
              <Card.Body>
                <div className="text-center mb-3">
                  <FaBuilding size={60} className="company-logo" style={{ color: '#63D7C7', marginBottom: '0.5rem' }} />
                  <h4 className="mt-2" style={{ fontWeight: 700, color: '#006A71', fontSize: '2rem', letterSpacing: '1px' }}>{employerData.companyName}</h4>
                  <p className="text-muted" style={{ fontSize: '1.1rem', fontWeight: 500 }}>{employerData.industry}</p>
                </div>

                <Row>
                  <Col md={6}>
                    <p><FaUserTie className="icon" style={{ color: '#048C91' }} /> <strong>Contact Person:</strong> {employerData.contactPerson}</p>
                    <p><FaEnvelope className="icon" style={{ color: '#048C91' }} /> <strong>Email:</strong> {employerData.email}</p>
                    <p><FaGlobe className="icon" style={{ color: '#048C91' }} /> <strong>Website:</strong> <a href={employerData.website} target="_blank" rel="noopener noreferrer" style={{ color: '#048C91', fontWeight: 600 }}>{employerData.website}</a></p>
                  </Col>
                  <Col md={6}>
                    <p><FaIndustry className="icon" style={{ color: '#048C91' }} /> <strong>Industry:</strong> {employerData.industry}</p>
                    <p><FaMapMarkerAlt className="icon" style={{ color: '#048C91' }} /> <strong>Address:</strong> {employerData.address}</p>
                  </Col>
                </Row>

                <div className="button-group mt-4 text-center">
                  <Button className="teal-button me-2" style={{ background: 'linear-gradient(90deg, #63D7C7 60%, #048C91 100%)', color: '#fff', fontWeight: 600, borderRadius: '10px', padding: '0.7rem 2rem', fontSize: '1.08rem', boxShadow: '0 2px 8px rgba(99,215,199,0.10)' }} onClick={() => navigate("/post-internship")}>Post Internship</Button>
                  <Button className="teal-button" style={{ background: 'linear-gradient(90deg, #63D7C7 60%, #048C91 100%)', color: '#fff', fontWeight: 600, borderRadius: '10px', padding: '0.7rem 2rem', fontSize: '1.08rem', boxShadow: '0 2px 8px rgba(99,215,199,0.10)' }} onClick={() => navigate("/hired-interns")}>Hired Interns</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default EmployerDashboard;