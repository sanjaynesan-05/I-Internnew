import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { resetPassword } from '../api';
import './ResetPassword.css';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp) {
      setError('OTP is required.');
      return;
    }
    if (!password || !confirmPassword) {
      setError('Please enter and confirm your new password.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      const response = await resetPassword({ email, otp, password });
      setSuccess(response.message || 'Password has been reset successfully.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.detail || 'Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="reset-password-container">
      <div className="reset-password-wrapper">
        <div className="reset-password-card">
          <div className="reset-password-header">
            <span className="reset-password-icon">
              <Lock size={40} />
            </span>
            <h2 className="reset-password-title">Reset Your Password</h2>
            <p className="reset-password-subtitle">
              Enter the OTP sent to your email and set your new password.
            </p>
          </div>
          {success && (
            <p className="reset-message reset-success">{success}</p>
          )}
          {error && (
            <p className="reset-message reset-error">{error}</p>
          )}
          {!success && (
            <form className="reset-password-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="otp">OTP</label>
                <input
                  className="form-control"
                  type="text"
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="password">New Password</label>
                <input
                  className="form-control"
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                <input
                  className="form-control"
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                />
              </div>
              <button
                type="submit"
                className="reset-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          )}
          <Link to="/login" className="reset-link">
            &larr; Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
