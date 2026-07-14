import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/axios';

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        // Standard user get is protected; we retrieve via a specific route or all profile route.
        // Wait, does the API have GET /user/:id or GET /user/profile?
        // Let's check:
        // BACKEND FEATURES / USER API:
        // GET /user/profile
        // GET /user/all
        // PUT /user/:id
        // DELETE /user/:id
        // So we can load the user from the full list (GET /user/all) and filter,
        // or just request the data. Since we don't have GET /user/:id in the specification list,
        // we can fetch the user details by downloading all users (GET /user/all) and searching for the ID!
        // That is very smart and works with the exact API spec defined in the prompt.
        const res = await api.get('/user/all');
        if (res.data && res.data.success) {
          const matchedUser = res.data.data.find((u) => u._id === id);
          if (matchedUser) {
            setName(matchedUser.name);
            setEmail(matchedUser.email);
            setPhone(matchedUser.phone);
          } else {
            setError('User not found in system listing.');
          }
        } else {
          setError('Failed to fetch user list data.');
        }
      } catch (err) {
        console.error(err);
        setError('Server error fetching user profiles.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !phone) {
      setError('Name, Email, and Phone number are required fields.');
      return;
    }

    try {
      setSubmitLoading(true);
      const updateData = { name, email, phone };
      if (password) {
        if (password.length < 6) {
          setError('Password must be at least 6 characters long');
          setSubmitLoading(false);
          return;
        }
        updateData.password = password;
      }

      const res = await api.put(`/user/${id}`, updateData);

      if (res.data && res.data.success) {
        setSuccess('Customer profile updated successfully!');
        setTimeout(() => {
          navigate('/admin/users');
        }, 1500);
      } else {
        setError(res.data.message || 'Profile update failed.');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 'Server error saving customer details.'
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-info" role="status">
          <span className="visually-hidden">Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 fade-in admin-form">
      <div className="mb-4">
        <Link to="/admin/users" className="text-secondary text-decoration-none d-flex align-items-center gap-1">
          <i className="bi bi-arrow-left"></i> Back to Customers Directory
        </Link>
      </div>

      <div className="card glass-card border-0 p-4 mx-auto" style={{ maxWidth: '600px' }}>
        <h3 className="fw-bold mb-4 text-white">Edit Customer Profile</h3>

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
            <label className="form-label text-secondary">Customer Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-secondary">Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-secondary">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label text-secondary">Reset Password (optional)</label>
            <input
              type="password"
              className="form-control"
              placeholder="Leave blank to keep password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="d-flex gap-2 justify-content-end">
            <Link to="/admin/users" className="btn btn-outline-light rounded-pill px-4">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn-info btn-admin rounded-pill px-4 d-flex align-items-center gap-1"
              disabled={submitLoading}
            >
              {submitLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status"></span>
                  Saving...
                </>
              ) : (
                <>
                  Save Changes <i className="bi bi-save-fill"></i>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserEdit;
