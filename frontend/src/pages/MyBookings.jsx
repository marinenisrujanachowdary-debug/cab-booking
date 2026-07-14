import React, { useState, useEffect } from 'react';
import api from '../services/axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/booking/user');
      if (res.data && res.data.success) {
        setBookings(res.data.data);
      } else {
        setError('Failed to load bookings list.');
      }
    } catch (err) {
      console.error(err);
      setError('Server error loading your booking logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      setActionLoading(true);
      const res = await api.put(`/booking/${bookingId}`, { status: 'Cancelled' });
      if (res.data && res.data.success) {
        alert('Booking cancelled successfully');
        fetchBookings();
      } else {
        alert(res.data.message || 'Failed to cancel booking.');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error occurred while cancelling ride.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="container py-5 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold text-white mb-1">My Booking History</h2>
          <p className="text-secondary mb-0">Track and manage your cab reservations</p>
        </div>
        <button onClick={fetchBookings} className="btn btn-outline-warning btn-sm px-3 rounded-pill" disabled={loading}>
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh History
        </button>
      </div>

      {error && (
        <div className="alert alert-danger py-3" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading bookings...</span>
          </div>
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-5 glass-card">
          <i className="bi bi-calendar-x text-secondary display-1 mb-3"></i>
          <h4 className="fw-semibold text-light">No Bookings Found</h4>
          <p className="text-secondary">You haven't requested any rides yet.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table glass-table">
            <thead>
              <tr>
                <th>Vehicle Details</th>
                <th>Pickup Location</th>
                <th>Dropoff Location</th>
                <th>Booking Date</th>
                <th>Estimated Fare</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => {
                const cab = booking.carId;
                const statusColor =
                  booking.status === 'Pending'
                    ? 'bg-warning text-dark'
                    : booking.status === 'Confirmed'
                    ? 'bg-success'
                    : booking.status === 'Completed'
                    ? 'bg-info text-dark'
                    : 'bg-danger';

                const canCancel = ['Pending', 'Confirmed'].includes(booking.status);

                return (
                  <tr key={booking._id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded overflow-hidden bg-dark d-none d-sm-block"
                          style={{ width: '60px', height: '40px' }}
                        >
                          {cab?.image ? (
                            <img
                              src={`http://localhost:5000/${cab.image}`}
                              alt={cab.name}
                              className="w-100 h-100 object-fit-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=100&auto=format&fit=crop';
                              }}
                            />
                          ) : (
                            <i className="bi bi-car-front-fill text-secondary d-flex h-100 justify-content-center align-items-center"></i>
                          )}
                        </div>
                        <div>
                          <strong className="text-white d-block">{cab?.name || 'N/A'}</strong>
                          <small className="text-secondary">{cab?.plateNumber || 'N/A'}</small>
                        </div>
                      </div>
                    </td>
                    <td>{booking.pickup}</td>
                    <td>{booking.drop}</td>
                    <td>
                      {new Date(booking.bookingDate).toLocaleString([], {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </td>
                    <td className="text-warning fw-semibold">
                      ${cab ? (cab.pricePerKm * 15).toFixed(2) : '0.00'}
                    </td>
                    <td>
                      <span className={`badge ${statusColor} px-3 py-2 rounded-pill fw-semibold`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      {canCancel ? (
                        <button
                          onClick={() => handleCancelBooking(booking._id)}
                          className="btn btn-outline-danger btn-sm rounded-pill px-3"
                          disabled={actionLoading}
                        >
                          Cancel Ride
                        </button>
                      ) : (
                        <button className="btn btn-sm btn-outline-secondary rounded-pill px-3" disabled>
                          No Actions
                        </button>
                      )}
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

export default MyBookings;
