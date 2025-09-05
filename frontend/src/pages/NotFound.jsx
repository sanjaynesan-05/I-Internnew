
import React from "react";
import { Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();
  // Get role from localStorage or context (assuming localStorage for simplicity)
  const role = localStorage.getItem('role');

  return (
    <Container className="not-found-container animated-fade-in">
      <div className="not-found-content">
        <div className="svg-illustration">
          {/* Modern SVG illustration for 404 */}
          <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="90" cy="110" rx="80" ry="10" fill="#f2f2f2" />
            <circle cx="60" cy="60" r="40" fill="#e9ecef" />
            <circle cx="120" cy="60" r="40" fill="#e9ecef" />
            <text x="50" y="80" fontSize="48" fontWeight="bold" fill="#dc3545" className="error-code-svg">404</text>
          </svg>
        </div>
        <h3 className="error-title">Oops! Page not found</h3>
        <p className="error-message">
          The page you are looking for might have been removed or does not exist.
        </p>
        <Button
          className="animated-bounce"
          variant="primary"
          size="lg"
          onClick={() => {
            if (role === 'student') {
              navigate('/interns');
            } else if (role === 'employer') {
              navigate('/employer');
            } else {
              navigate('/');
            }
          }}
        >
          Go to Home
        </Button>
      </div>
    </Container>
  );
};

export default NotFound;
