// src/pages/VerifyEmail.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { verifyAndRegister, requestRegisterOTP } from '../api';
import './VerifyEmail.css';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      setError("No email provided. Please start the registration process again.");
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await verifyAndRegister({
        email: email,
        otp: otp,
      });
      setSuccess('Verification successful! Redirecting to dashboard...');
      setTimeout(() => {
        const userRole = location.state?.role;
        if (userRole === 'student') {
          window.location.href = '/interns';
        } else if (userRole === 'employer') {
          window.location.href = '/employer';
        } else {
          window.location.href = '/';
        }
      }, 2000);
    } catch (err) {
      setError('Invalid or expired OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      await requestRegisterOTP(location.state?.userData);
      setSuccess('A new OTP has been sent to your email.');
    } catch (err) {
      setError('Failed to resend OTP. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="verify-email-container">
      <div className="verify-email-wrapper">
        <div className="verify-email-card">
          <div className="verify-email-header">
            <span className="verify-email-icon">
              <Mail size={40} />
            </span>
            <h2 className="verify-email-title">Verify Your Email</h2>
            <p className="verify-email-subtitle">
              Enter the OTP sent to your email to complete registration.
            </p>
          </div>
          {success && <p className="verify-message verify-success">{success}</p>}
          {error && <p className="verify-message verify-error">{error}</p>}
          {!success && (
            <form className="verify-email-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  className="form-control"
                  type="email"
                  id="email"
                  value={email}
                  style={{ backgroundColor: '#e9ecef', cursor: 'not-allowed' }}
                  readOnly
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="otp">One-Time Password (OTP)</label>
                <input
                  className="form-control"
                  type="text"
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter the OTP from your email"
                  required
                />
              </div>
              <button
                type="submit"
                className="verify-btn"
                disabled={isLoading || !email}
              >
                {isLoading ? 'Verifying...' : 'Verify and Register'}
              </button>
              <button
                type="button"
                className="verify-btn"
                style={{ background: '#6b7280', marginTop: '0.5rem' }}
                onClick={handleResendOtp}
                disabled={isLoading}
              >
                Resend OTP
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;