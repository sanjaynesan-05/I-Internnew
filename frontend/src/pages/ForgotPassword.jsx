import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { requestPasswordReset } from '../api';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email address is required.');
      return;
    }
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await requestPasswordReset({ email });
      setSuccess(response.message || 'OTP has been sent to your email.');
      setTimeout(() => {
        navigate('/reset-password', { state: { email: email } });
      }, 2000);
    } catch (err) {
      setError(err.detail || 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-wrapper">
        <div className="forgot-password-card">
          <div className="forgot-password-header">
            <span className="forgot-password-icon">
              <Mail size={40} />
            </span>
            <h2 className="forgot-password-title">Forgot Your Password?</h2>
            <p className="forgot-password-subtitle">
              No problem. Enter your email below and we will send you a link to reset it.
            </p>
          </div>
          {success && (
            <p className="forgot-message forgot-success">{success}</p>
          )}
          {error && (
            <p className="forgot-message forgot-error">{error}</p>
          )}
          {!success && (
            <form className="forgot-password-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  className="form-control"
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <button
                type="submit"
                className="forgot-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          )}
          <Link to="/login" className="forgot-link">
            &larr; Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
