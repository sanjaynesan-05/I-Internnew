import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, Table, Button, Alert, Spinner, ProgressBar } from "react-bootstrap";

function ViewApplicants({ applicants, loading, error, internshipId, getStatusBadge, handleStatusUpdate }) {
  const navigate = useNavigate();

  if (loading) {
    return <div className="text-center p-5"><Spinner animation="border" /></div>;
  }

  return (
    <div className="view-applicants-container">
      <Card className="view-applicants-card">
        <h2 className="page-title">Ranked Applicants for Internship #{internshipId}</h2>
        {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}
        <Table striped bordered hover responsive className="applicants-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Match Score</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applicants && applicants.length > 0 ? (
              applicants.map((applicant) => (
                <tr key={applicant.id}>
                  <td>
                    <Link to={`/applicant/${applicant.student_id}`}>
                      {applicant.name}
                    </Link>
                  </td>
                  <td>
                    {applicant.match_score != null ? (
                      <div className="d-flex align-items-center">
                        <span className="me-2 fw-bold">{applicant.match_score}%</span>
                        <ProgressBar
                          now={applicant.match_score}
                          variant={applicant.match_score > 75 ? 'success' : applicant.match_score > 50 ? 'info' : 'warning'}
                          style={{ width: '100px' }}
                        />
                      </div>
                    ) : <span className="text-muted">N/A</span>}
                  </td>
                  <td>
                    {getStatusBadge(applicant.status)}
                  </td>
                  <td>
                    {/* Conditional Action Buttons */}
                    {(applicant.status === "pending" || applicant.status === "reviewed") && (
                      <>
                        <Button size="sm" variant="success" className="me-2" onClick={() => handleStatusUpdate(applicant.id, "accepted")}>Send Offer</Button>
                        <Button size="sm" variant="danger" onClick={() => handleStatusUpdate(applicant.id, "rejected")}>Reject</Button>
                      </>
                    )}
                    {applicant.status === "accepted" && (
                      <span className="text-muted fst-italic">Waiting for Student...</span>
                    )}
                    {applicant.status === "hired" && (
                      <Button size="sm" variant="primary" onClick={() => navigate(`/applicant/${applicant.student_id}`)}>
                        View Contact
                      </Button>
                    )}
                    {(applicant.status === "rejected" || applicant.status === "withdrawn") && (
                      <span className="text-muted">No action required.</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">No applicants yet.</td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default ViewApplicants;
