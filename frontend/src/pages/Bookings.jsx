import React, { useState, useEffect } from 'react';
import api from '../services/axios';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchAllBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/booking');
      if (res.data && res.data.success) {
        setBookings(res.data.data);
      } else {
        setError('Failed to fetch booking directory.');
      }
    } catch (err) {
      console.error(err);
      setError('Server error loading master bookings list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBookings();
  }, []);

  const handleUpdateStatus = async (bookingId, newStatus) => {
    try {
      setActionLoading(true);
      const res = await api.put(`/booking/${bookingId}`, { status: newStatus });
      if (res.data && res.data.success) {
        alert(`Booking status updated to ${newStatus}`);
        fetchAllBookings();
      } else {
        alert(res.data.message || 'Failed to update status.');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error occurred while updating status.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to permanently delete this booking log?')) {
      return;
    }

    try {
      setActionLoading(true);
      const res = await api.delete(`/booking/${bookingId}`);
      if (res.data && res.data.success) {
        alert('Booking record deleted successfully');
        fetchAllBookings();
      } else {
        alert(res.data.message || 'Deletion request failed.');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error occurred while deleting booking.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="container py-5 fade-in admin-form">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold text-white mb-1">Bookings Management</h2>
          <p className="text-secondary mb-0">Review requests, confirm rides, or remove log files</p>
        </div>
        <button onClick={fetchAllBookings} className="btn btn-outline-info btn-sm px-3 rounded-pill" disabled={loading}>
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh list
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
            <span className="visually-hidden">Loading bookings...</span>
          </div>
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-5 glass-card">
          <i className="bi bi-calendar-x text-secondary display-1 mb-3"></i>
          <h4 className="fw-semibold text-light">No Bookings Registered</h4>
          <p className="text-secondary">Requests will appear here when customers book a cab.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table glass-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Cab details</th>
                <th>Route (Pickup ➔ Drop)</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => {
                const customer = booking.userId;
                const cab = booking.carId;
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
                      <strong className="text-white d-block">{customer?.name || 'Deleted Client'}</strong>
                      <small className="text-secondary">{customer?.email || 'N/A'}</small>
                    </td>
                    <td>
                      <strong className="text-white d-block">{cab?.name || 'Deleted Cab'}</strong>
                      <small className="text-secondary">{cab?.plateNumber || 'N/A'}</small>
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
                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        {booking.status === 'Pending' && (
                          <button
                            onClick={() => handleUpdateStatus(booking._id, 'Confirmed')}
                            className="btn btn-success btn-sm rounded-pill px-2 py-1"
                            disabled={actionLoading}
                          >
                            <i className="bi bi-check-lg"></i> Confirm
                          </button>
                        )}
                        {booking.status === 'Confirmed' && (
                          <button
                            onClick={() => handleUpdateStatus(booking._id, 'Completed')}
                            className="btn btn-info btn-sm text-dark rounded-pill px-2 py-1"
                            disabled={actionLoading}
                          >
                            <i className="bi bi-flag-fill"></i> Complete
                          </button>
                        )}
                        {['Pending', 'Confirmed'].includes(booking.status) && (
                          <button
                            onClick={() => handleUpdateStatus(booking._id, 'Cancelled')}
                            className="btn btn-warning btn-sm text-dark rounded-pill px-2 py-1"
                            disabled={actionLoading}
                          >
                            <i className="bi bi-slash-circle"></i> Cancel
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteBooking(booking._id)}
                          className="btn btn-outline-danger btn-sm rounded-pill px-2 py-1"
                          disabled={actionLoading}
                        >
                          <i className="bi bi-trash-fill"></i> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Bookings;
