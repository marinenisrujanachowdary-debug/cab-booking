import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/axios';

const Aregister = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      setLoading(true);
      const res = await api.post('/admin/register', { name, email, password });

      if (res.data && res.data.success) {
        setSuccess('Admin registration successful! Redirecting to login...');
        setTimeout(() => {
          navigate('/admin/login');
        }, 2000);
      } else {
        setError(res.data.message || 'Admin registration failed');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 'Server error. Email might be registered.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '85vh' }}>
      <div
        className="card glass-card p-4 my-4 shadow fade-in admin-form admin-card-hover"
        style={{ width: '100%', maxWidth: '480px' }}
      >
        <div className="text-center mb-4">
          <i className="bi bi-shield-plus text-info display-4"></i>
          <h2 className="fw-bold mt-2">Admin Registration</h2>
          <p className="text-secondary">Create a new system administrator account</p>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div>{error}</div>
          </div>
        )}

        {success && (
          <div className="alert alert-success d-flex align-items-center py-2" role="alert">
            <i className="bi bi-check-circle-fill me-2"></i>
            <div>{success}</div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-light">Full Name</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-info">
                <i className="bi bi-person-fill"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Admin Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-light">Admin Email</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-info">
                <i className="bi bi-envelope-fill"></i>
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="name@cabbook.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-light">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-info">
                <i className="bi bi-lock-fill"></i>
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-admin w-100 py-2 rounded-pill d-flex justify-content-center align-items-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Registering...
              </>
            ) : (
              <>
                Create Admin <i className="bi bi-shield-check"></i>
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <span className="text-secondary">Already have an admin account? </span>
          <Link to="/admin/login" className="text-info fw-semibold text-decoration-none">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Aregister;
