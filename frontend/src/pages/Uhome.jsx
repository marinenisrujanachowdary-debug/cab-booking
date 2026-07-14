import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/axios';

const Uhome = () => {
  const { user, updateUserProfile } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !phone) {
      setError('Name, Email, and Phone number are required fields.');
      return;
    }

    try {
      setLoading(true);
      const updateData = { name, email, phone };
      if (password) {
        if (password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }
        updateData.password = password;
      }

      const res = await api.put(`/user/${user._id}`, updateData);

      if (res.data && res.data.success) {
        updateUserProfile(res.data.data);
        setPassword('');
        setSuccess('Profile updated successfully!');
      } else {
        setError(res.data.message || 'Profile update failed.');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 'Server error. Email may already be in use.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 fade-in">
      <div className="row g-4">
        {/* Profile Card & Info */}
        <div className="col-lg-5">
          <div className="card glass-card p-4 h-100 border-0">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="bg-warning rounded-circle d-flex justify-content-center align-items-center" style={{ width: '70px', height: '70px' }}>
                <i className="bi bi-person-fill text-dark fs-1"></i>
              </div>
              <div>
                <h3 className="fw-bold mb-0 text-white">{user?.name}</h3>
                <span className="badge bg-warning text-dark rounded-pill fw-semibold">Customer Account</span>
              </div>
            </div>

            <hr className="border-secondary opacity-25" />

            <div className="mt-3 gap-3 d-flex flex-column">
              <div>
                <small className="text-secondary d-block">EMAIL ADDRESS</small>
                <span className="fs-5 text-light">{user?.email}</span>
              </div>
              <div>
                <small className="text-secondary d-block">PHONE NUMBER</small>
                <span className="fs-5 text-light">{user?.phone || 'Not Provided'}</span>
              </div>
              <div>
                <small className="text-secondary d-block">REGISTRATION DATE</small>
                <span className="fs-5 text-light">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            </div>

            <div className="mt-5 d-grid gap-2">
              <Link to="/cabs" className="btn btn-taxi py-2 rounded-pill d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-search"></i> Book a Cab Now
              </Link>
              <Link to="/mybookings" className="btn btn-outline-light py-2 rounded-pill d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-calendar-event"></i> My Bookings List
              </Link>
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="col-lg-7">
          <div className="card glass-card p-4 border-0">
            <h3 className="fw-bold mb-4 text-white">Edit Profile Settings</h3>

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

            <form onSubmit={handleUpdate}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label text-secondary">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-secondary">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-secondary">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-secondary">New Password (optional)</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Leave empty to keep current"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-4">
                <button
                  type="submit"
                  className="btn btn-taxi py-2 px-4 rounded-pill d-flex align-items-center gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status"></span>
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      Save Profile Changes <i className="bi bi-shield-fill-check"></i>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Uhome;
