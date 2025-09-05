// src/pages/InternsDashboard.jsx

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";
import { Alert, Button, Badge, Form, Card, Spinner } from "react-bootstrap";
import { X, Search as SearchIcon } from 'lucide-react';
import {
    fetchCurrentUser,
    fetchMyStudentProfile,
    fetchMyApplications,
    fetchRecommendedInternships,
    fetchInternshipDetail
} from "../api";
import "./InternsDashboard.css";

/* -------------------- HELPER HOOK -------------------- */
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

/* -------------------- SEARCH OVERLAY -------------------- */
const SearchOverlay = ({ onClose }) => {
    const navigate = useNavigate();
    const [recommendations, setRecommendations] = useState([]);
    const [filteredResults, setFilteredResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    useEffect(() => {
        const loadRecommendations = async () => {
            try {
                setLoading(true);
                const data = await fetchRecommendedInternships();
                setRecommendations(data);
                setFilteredResults(data);
            } catch (err) {
                setError("Failed to load recommendations.");
            } finally {
                setLoading(false);
            }
        };
        loadRecommendations();
    }, []);

    useEffect(() => {
        if (debouncedSearchTerm) {
            const lowercasedTerm = debouncedSearchTerm.toLowerCase();
            setFilteredResults(
                recommendations.filter(internship =>
                    internship.title.toLowerCase().includes(lowercasedTerm) ||
                    internship.location.toLowerCase().includes(lowercasedTerm) ||
                    (internship.skills_required && internship.skills_required.toLowerCase().includes(lowercasedTerm))
                )
            );
        } else {
            setFilteredResults(recommendations);
        }
    }, [debouncedSearchTerm, recommendations]);

    return (
        <div className="search-overlay">
            <div className="search-overlay-header">
                <h3>Search & Discover Internships</h3>
                <Button variant="light" onClick={onClose} className="close-btn"><X /></Button>
            </div>
            <div className="search-overlay-body">
                <Form.Control
                    type="text"
                    placeholder="Filter by title, location, or skill..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input-overlay mb-4"
                    autoFocus
                />
                {loading && <div className="text-center p-5"><Spinner animation="border" /></div>}
                {error && <Alert variant="danger">{error}</Alert>}
                {!loading && !error && (
                    <div className="search-results">
                        {filteredResults.length > 0
                            ? filteredResults.map(internship => (
                                <Card key={internship.id} className="mb-3 search-result-card" onClick={() => navigate(`/internship-description/${internship.id}`)}>
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-start">
                                            <div>
                                                <Card.Title className="search-card-title">{internship.title}</Card.Title>
                                                <Card.Subtitle className="mb-2 text-muted">{internship.employer?.employer_profile?.company_name || 'Company Unavailable'}</Card.Subtitle>
                                                <Card.Subtitle className="mb-2 text-muted">{internship.location} | {internship.duration}</Card.Subtitle>
                                            </div>
                                            <Badge bg="success">{internship.match_score}% Match</Badge>
                                        </div>
                                    </Card.Body>
                                </Card>
                            ))
                            : <Alert variant="info">No matches found.</Alert>
                        }
                    </div>
                )}
            </div>
        </div>
    );
};

/* -------------------- MAIN DASHBOARD -------------------- */
const InternsDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [offers, setOffers] = useState([]);
    const [recommendedInternships, setRecommendedInternships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);
    const [credits, setCredits] = useState(0);
    const [showSearch, setShowSearch] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [userData, profileData, applicationsData, recommendationsData] = await Promise.all([
                    fetchCurrentUser(),
                    fetchMyStudentProfile(),
                    fetchMyApplications(),
                    fetchRecommendedInternships()
                ]);

                const combinedUser = {
                    name: `${userData.first_name || ''} ${userData.last_name || ''}`.trim(),
                    email: userData.email,
                    phone: userData.phone_number || "+91 9876543210",
                    photo: userData.profile_picture_url || null,
                    skills: profileData.skills ? profileData.skills.split(',').map(s => s.trim()) : ["Add your skills"],
                };
                setUser(combinedUser);
                setCredits(userData.credits);

                const applicationsWithDetails = await Promise.all(
                    applicationsData.map(async (app) => {
                        const internshipDetails = await fetchInternshipDetail(app.internship_id);
                        return { ...app, internship: internshipDetails };
                    })
                );
                setApplications(applicationsWithDetails);
                setOffers(applicationsWithDetails.filter(app => app.status === 'accepted'));
                setRecommendedInternships(recommendationsData);

            } catch (err) {
                setError("Failed to load dashboard data. Please log in again.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

        if (loading) return (
            <div className="loading-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                <Spinner animation="border" variant="primary" style={{ width: '4rem', height: '4rem', marginBottom: '1.5rem' }} />
                <h2 style={{ color: '#006A71', fontWeight: 600 }}>Loading Dashboard...</h2>
            </div>
        );
    if (error) return <div className="error-state"><h1>{error}</h1></div>;

    return (
        <>
            {showSearch && <SearchOverlay onClose={() => setShowSearch(false)} />}
            <div className="dashboard">
                <main className="dashboard-grid">
                    
                    {/* LEFT COLUMN */}
                    <div className="left-column">
                        <ProfileCard user={user} />
                        <InternshipApplicationTracker applications={applications} setApplications={setApplications} />
                    </div>

                    {/* MIDDLE COLUMN */}
                    <div className="middle-column">
                        <InternshipSearch
                            recommendations={recommendedInternships}
                            loading={loading}
                            onFindMoreClick={() => setShowSearch(true)}
                        />
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="right-column">
                        <WelcomeOverview userName={user?.name || "Intern"} credits={credits} />
                        <OffersSection offers={offers} />
                        <div className="resume-builder">
                            <button
                                className="btn primary large w-100"
                                onClick={() => navigate('/build-resume')}
                            >
                                Build Resume
                            </button>
                        </div>
                    </div>

                </main>
            </div>
        </>
    );
};

/* -------------------- CHILD COMPONENTS -------------------- */
function ProfileCard({ user }) {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    return (
        <section className="card profile-card" style={{ boxShadow: '0 8px 32px rgba(99,215,199,0.15)', border: 'none', background: 'linear-gradient(135deg, #f8fafd 60%, #e6fcf9 100%)', maxWidth: '340px', minWidth: '260px', margin: '0 auto' }}>
            <div className="profile-header" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e0e0e0', paddingBottom: '0.5rem', marginBottom: '1rem', gap: '0.7rem' }}>
                <h3 style={{ fontWeight: 700, letterSpacing: '1px', color: '#006A71', fontSize: '1.1rem', margin: 0 }}>PROFILE</h3>
                <button className="btn small" style={{ background: '#63D7C7', color: '#fff', fontWeight: 600, minWidth: '110px', padding: '0.5rem 0.7rem' }} onClick={() => navigate('/my-profile')}>VIEW PROFILE</button>
            </div>

            <div className="profile-body" style={{ alignItems: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
                <div className="avatar" style={{ boxShadow: '0 4px 16px rgba(99,215,199,0.18)', border: '3px solid #63D7C7', background: '#fff' }}>
                    {user?.photo
                        ? <img src={user.photo} alt={user.name} style={{ borderRadius: '50%', border: '2px solid #63D7C7' }} />
                        : <div className="avatar-placeholder" style={{ color: '#63D7C7', fontSize: '2.2rem', fontWeight: 700 }}>
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                          </div>}
                </div>
                <div className="profile-info" style={{ flex: 1 }}>
                    <h4 style={{ fontWeight: 700, fontSize: '1.3rem', marginBottom: '0.2rem', color: '#006A71' }}>{user?.name}</h4>
                    <p style={{ margin: '2px 0', fontSize: '0.98rem', color: '#555', fontWeight: 500 }}>{user?.email}</p>
                    <p style={{ margin: '2px 0', fontSize: '0.95rem', color: '#555' }}>{user?.phone}</p>
                    {user?.skills && (
                        <div className="skill-list" style={{ marginTop: '0.7rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                            {user.skills.map((skill, idx) => (
                                <span key={idx} className="chip" style={{ background: '#63D7C7', color: '#fff', borderRadius: '16px', padding: '0.25rem 0.8rem', fontSize: '0.82rem', fontWeight: 500, boxShadow: '0 2px 8px rgba(99,215,199,0.10)' }}>{skill}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="profile-actions" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: '0.7rem', marginTop: '1.2rem' }}>
                <button className="btn small" style={{ background: '#006A71', color: '#fff', fontWeight: 600, minWidth: '110px', padding: '0.5rem 0.7rem' }} onClick={() => navigate('/profile')}>EDIT PROFILE</button>
                <button className="btn small" style={{ background: '#63D7C7', color: '#fff', fontWeight: 600, minWidth: '110px', padding: '0.5rem 0.7rem' }} onClick={() => fileInputRef.current.click()}>UPLOAD RESUME</button>
                <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={() => alert("Resume upload logic")} />
            </div>
        </section>
    );
}

function OffersSection({ offers = [] }) {
    const navigate = useNavigate();
    return (
        <section className="card offers-card">
            <div className="card-header"><h2>Offers</h2></div>
            <div className="offers-body">
                {offers.length === 0 ? (
                    <div className="muted-text">No pending offers.</div>
                ) : (
                    <ul className="apps-list">
                        {offers.map(offer => (
                            <li key={offer.id} className="app-item" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem 0' }}>
                                <div className="app-main" style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                    <strong style={{ fontSize: '1.08rem', color: '#006A71' }}>{offer.internship.title}</strong>
                                    <span className="muted small">{offer.internship.employer?.employer_profile?.company_name || 'Company N/A'}</span>
                                    <span className="muted small">Stipend: {offer.internship.stipend || 'N/A'}</span>
                                    {offer.created_at && <span className="muted small">Offer Date: {new Date(offer.created_at).toLocaleDateString()}</span>}
                                    <div className="status-badge status-offer" style={{ background: '#63D7C7', color: '#fff', fontWeight: 600, borderRadius: '8px', padding: '0.3rem 0.7rem', display: 'inline-block', marginTop: '0.3rem' }}>Offer Received!</div>
                                </div>
                                <div className="app-actions" style={{ marginTop: '0.5rem' }}>
                                    <button 
                                        className="btn primary small"
                                        style={{ minWidth: '120px', fontWeight: 600 }}
                                        onClick={() => navigate(`/internship-description/${offer.internship_id}`)}
                                    >
                                        View & Respond
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}

function WelcomeOverview({ userName, credits }) {
    const creditScorePercent = Math.round((credits / 5) * 100);
    return (
        <section className="card welcome-card">
            <div className="card-header">
                <h2>Welcome back, {userName}!</h2>
            </div>
            <div className="welcome-body">
                <div className="credits-display">
                    <div className="credits-number">{credits}</div>
                    <div className="credits-label">Credits Available</div>
                    <div className="credits-usage">{credits}/5 used this month</div>
                </div>
                <div className="credits-chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart 
                            cx="50%" cy="50%" 
                            innerRadius="70%" outerRadius="100%" 
                            barSize={12} 
                            data={[{ value: creditScorePercent, fill: "#00c49f" }]} 
                            startAngle={90} endAngle={-270}
                        >
                            <RadialBar minAngle={15} clockWise dataKey="value" cornerRadius={10} background={{ fill: '#eee' }} />
                            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">{creditScorePercent}%</text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </section>
    );
}

function InternshipApplicationTracker({ applications, setApplications }) {
    function withdrawApplication(id) {
        setApplications((prev) => prev.filter((a) => a.id !== id));
    }
    return (
        <section className="card tracker-card">
            <div className="card-header"><h2>Applications Tracker</h2></div>
            <div className="tracker-body">
                {applications.length === 0 ? (
                    <div className="muted-text">No applications yet.</div>
                ) : (
                    <ul className="apps-list">
                        {applications.map((app) => (
                            <li key={app.id} className="app-item">
                                <div className="app-main">
                                    <div className="app-title-status">
                                        <strong className="app-title">{app.internship.title}</strong>
                                        <span className={`status-badge status-${app.status.toLowerCase()}`}>{app.status}</span>
                                    </div>
                                    <div className="app-details muted small">
                                        {app.internship.employer?.employer_profile?.company_name || "Company N/A"} &nbsp;|&nbsp; {app.internship.location} &nbsp;|&nbsp; {app.internship.stipend}
                                    </div>
                                </div>
                                <div className="app-actions">
                                    <button className="btn-text small" onClick={() => withdrawApplication(app.id)}>Withdraw</button>
                                    <button className="btn-text small">Follow-up</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}

function InternshipSearch({ recommendations, loading, onFindMoreClick }) {
    const navigate = useNavigate();

    return (
        <section className="card search-card">
            <div className="card-header">
                <h2>Find Internships</h2>
            </div>
            <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                 <Button variant="primary" className="w-100" onClick={onFindMoreClick}>
                    <SearchIcon size={18} className="me-2" />
                    Open Smart Search
                </Button>
            </div>
            <div className="recommended" style={{ padding: '1rem' }}>
                <h4>Recommended for you</h4>
                {loading && <div className="muted-text">Loading...</div>}
                {!loading && recommendations.length === 0 && <div className="muted-text">Complete your profile to see internships.</div>}
                <ul className="rec-list">
                    {recommendations.slice(0, 5).map((r) => (
                        <li key={r.id} className="rec-item" style={{ position: 'relative' }}>
                            <div className="rec-details">
                                <div className="d-flex justify-content-between align-items-start">
                                    <strong>{r.title}</strong>
                                </div>
                                {r.match_score != null && (
                                    <span style={{
                                        position: 'absolute',
                                        top: '10px',
                                        right: '18px',
                                        background: '#63D7C7',
                                        color: '#fff',
                                        borderRadius: '12px',
                                        padding: '2px 10px',
                                        fontSize: '0.95rem',
                                        fontWeight: 600,
                                        boxShadow: '0 2px 6px rgba(99,215,199,0.15)'
                                    }}>
                                        {r.match_score}% Match
                                    </span>
                                )}
                                <div className="muted small">{r.employer?.employer_profile?.company_name || "Company N/A"}</div>
                                <div className="muted small">{r.location} • {r.duration} • {r.stipend}</div>
                            </div>
                            <div className="rec-actions">
                                <button className="btn primary" onClick={() => navigate(`/internship-description/${r.id}`)}>Details</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default InternsDashboard;
