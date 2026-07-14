import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/axios';

const Ahome = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCars: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/dashboard');
      if (res.data && res.data.success) {
        setStats(res.data.data.stats);
        setRecentBookings(res.data.data.recentBookings);
      } else {
        setError('Failed to fetch dashboard intelligence.');
      }
    } catch (err) {
      console.error(err);
      setError('Server error loading administration statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="container py-5 fade-in admin-form">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold text-white mb-1">Control Dashboard</h2>
          <p className="text-secondary mb-0">System metrics and recent actions summary</p>
        </div>
        <button onClick={fetchDashboardData} className="btn btn-outline-info btn-sm px-3 rounded-pill" disabled={loading}>
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh Stats
        </button>
      </div>

      {error && (
        <div className="alert alert-danger py-3" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-info" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading telemetry...</span>
          </div>
        </div>
      ) : (
        <>
          {/* Dashboard Metric Grid */}
          <div className="row g-4 mb-5">
            <div className="col-md-6 col-lg-3">
              <div className="card glass-card admin-card-hover p-4 border-0 text-center">
                <div className="text-info mb-3">
                  <i className="bi bi-people-fill display-5"></i>
                </div>
                <h2 className="fw-bold text-white">{stats.totalUsers}</h2>
                <span className="text-secondary uppercase fs-7">Active Users</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card glass-card admin-card-hover p-4 border-0 text-center">
                <div className="text-info mb-3">
                  <i className="bi bi-car-front-fill display-5"></i>
                </div>
                <h2 className="fw-bold text-white">{stats.totalCars}</h2>
                <span className="text-secondary uppercase fs-7">Registered Cabs</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card glass-card admin-card-hover p-4 border-0 text-center">
                <div className="text-info mb-3">
                  <i className="bi bi-calendar-check display-5"></i>
                </div>
                <h2 className="fw-bold text-white">{stats.totalBookings}</h2>
                <span className="text-secondary uppercase fs-7">Total Bookings</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card glass-card admin-card-hover p-4 border-0 text-center">
                <div className="text-success mb-3">
                  <i className="bi bi-currency-dollar display-5"></i>
                </div>
                <h2 className="fw-bold text-success">${stats.totalRevenue}</h2>
                <span className="text-secondary uppercase fs-7">Estimated Revenue</span>
              </div>
            </div>
          </div>

          {/* Recent Bookings Panel */}
          <div className="card glass-card border-0 p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="fw-bold text-white mb-0">Recent Ride Requests</h3>
              <Link to="/admin/bookings" className="btn btn-outline-info btn-sm px-3 rounded-pill">
                View All Bookings <i className="bi bi-arrow-right-short"></i>
              </Link>
            </div>

            {recentBookings.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-secondary mb-0">No booking requests available in system records.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table glass-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Cab</th>
                      <th>Route (Pickup ➔ Drop)</th>
                      <th>Pickup Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => {
                      const statusColor =
                        booking.status === 'Pending'
                          ? 'bg-warning text-dark'
                          : booking.status === 'Confirmed'
                          ? 'bg-success'
                          : booking.status === 'Completed'
                          ? 'bg-info text-dark'
                          : 'bg-danger';

                      return (
                        <tr key={booking._id}>
                          <td>
                            <strong className="text-white d-block">{booking.userId?.name || 'Deleted User'}</strong>
                            <small className="text-secondary">{booking.userId?.phone || 'N/A'}</small>
                          </td>
                          <td>
                            <strong className="text-white d-block">{booking.carId?.name || 'Deleted Car'}</strong>
                            <small className="text-secondary">{booking.carId?.plateNumber || 'N/A'}</small>
                          </td>
                          <td>
                            <span className="text-light">{booking.pickup}</span>
                            <i className="bi bi-arrow-right mx-2 text-info"></i>
                            <span className="text-light">{booking.drop}</span>
                          </td>
                          <td>
                            {new Date(booking.bookingDate).toLocaleString([], {
                              dateStyle: 'short',
                              timeStyle: 'short',
                            })}
                          </td>
                          <td>
                            <span className={`badge ${statusColor} px-3 py-2 rounded-pill fw-semibold`}>
                              {booking.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Ahome;
