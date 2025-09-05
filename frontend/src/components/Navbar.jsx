// src/components/Navbar.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";
import { Navbar, Nav, Dropdown, Container, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Navbar.css";

const NavigationBar = () => {
  const { currentUser, isAuthenticated, logout } = useAuth();

  // Determine dashboard route based on user role
  let dashboardRoute = "/dashboard";
  if (currentUser?.role === "student") dashboardRoute = "/interns-dashboard";
  if (currentUser?.role === "employer") dashboardRoute = "/employer/dashboard";

  return (
    <Navbar className="navbar-container" expand="lg">
      <Container>
        <Link to="/" className="logo-container">
          <Image src={logo} className="logo-image" alt="logo" />
          <span className="app-name">I-Intern</span>
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto navbar-links">
            {!isAuthenticated && (
              <Link to="/" className="nav-link">Home</Link>
            )}
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/blog" className="nav-link">Blog</Link>
            {!isAuthenticated ? (
              <Link to="/login" className="nav-link">Login</Link>
            ) : currentUser?.role === "student" ? (
              <Dropdown align="end" className="profile-dropdown">
                <Dropdown.Toggle variant="link" className="profile-link" id="profile-dropdown-toggle">
                  {currentUser?.profilePic ? (
                    <Image src={currentUser.profilePic} roundedCircle className="profile-pic" alt="Profile" />
                  ) : (
                    <FaUserCircle size={28} className="profile-icon" />
                  )}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/interns">Dashboard</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/profile">Profile</Dropdown.Item>
                  <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : currentUser?.role === "employer" ? (
              <Dropdown align="end" className="profile-dropdown">
                <Dropdown.Toggle variant="link" className="profile-link" id="profile-dropdown-toggle">
                  {currentUser?.profilePic ? (
                    <Image src={currentUser.profilePic} roundedCircle className="profile-pic" alt="Profile" />
                  ) : (
                    <FaUserCircle size={28} className="profile-icon" />
                  )}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/employer">Dashboard</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/employer/profile">Profile</Dropdown.Item>
                  <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : null}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
