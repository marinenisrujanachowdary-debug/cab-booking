import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/axios';

const BookCab = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cab, setCab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form Fields
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [distance, setDistance] = useState(15); // Dynamic distance in KM

  useEffect(() => {
    const fetchCabDetails = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/cars/${id}`);
        if (res.data && res.data.success) {
          setCab(res.data.data);
        } else {
          setError('Failed to load cab information.');
        }
      } catch (err) {
        console.error(err);
        setError('Server error loading cab details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCabDetails();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!pickup || !drop || !bookingDate) {
      setError('Please fill in all booking fields.');
      return;
    }

    try {
      setBookingLoading(true);
      const res = await api.post('/booking', {
        carId: id,
        pickup,
        drop,
        bookingDate,
      });

      if (res.data && res.data.success) {
        setSuccess('Cab booked successfully! Redirecting to your bookings...');
        setTimeout(() => {
          navigate('/mybookings');
        }, 2000);
      } else {
        setError(res.data.message || 'Booking submission failed.');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 'Server error. Failed to complete booking.'
      );
    } finally {
      setBookingLoading(false);
    }
  };

  const estimatedFare = cab ? (cab.pricePerKm * distance).toFixed(2) : 0;

  if (loading) {
    return (
      <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading details...</span>
        </div>
      </div>
    );
  }

  if (error && !cab) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
        <Link to="/cabs" className="btn btn-taxi py-2 rounded-pill mt-3">
          Back to Cabs List
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5 fade-in">
      <div className="mb-4">
        <Link to="/cabs" className="text-secondary text-decoration-none d-flex align-items-center gap-1">
          <i className="bi bi-arrow-left"></i> Back to Fleet
        </Link>
      </div>

      <div className="row g-4">
        {/* Cab Summary Column */}
        <div className="col-lg-5">
          <div className="card glass-card border-0 overflow-hidden h-100">
            <div style={{ height: '230px', backgroundColor: '#1e293b' }}>
              {cab.image ? (
                <img
                  src={`http://localhost:5000/${cab.image}`}
                  alt={`${cab.name} ${cab.model}`}
                  className="w-100 h-100 object-fit-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop';
                  }}
                />
              ) : (
                <div className="d-flex h-100 justify-content-center align-items-center">
                  <i className="bi bi-car-front-fill text-secondary" style={{ fontSize: '5rem' }}></i>
                </div>
              )}
            </div>

            <div className="card-body p-4">
              <span className="badge bg-success px-3 py-1 rounded-pill mb-3">Available</span>
              <h3 className="fw-bold text-white mb-1">{cab.name}</h3>
              <p className="text-secondary mb-4">{cab.model}</p>

              <div className="row g-3">
                <div className="col-6">
                  <small className="text-secondary d-block">PLATE NUMBER</small>
                  <span className="text-light fw-medium">{cab.plateNumber}</span>
                </div>
                <div className="col-6">
                  <small className="text-secondary d-block">SEATS</small>
                  <span className="text-light fw-medium">{cab.seats} Passengers</span>
                </div>
                <div className="col-6">
                  <small className="text-secondary d-block">FUEL TYPE</small>
                  <span className="text-light fw-medium">{cab.fuelType}</span>
                </div>
                <div className="col-6">
                  <small className="text-secondary d-block">PRICE PER KM</small>
                  <span className="text-warning fw-semibold">${cab.pricePerKm}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form Column */}
        <div className="col-lg-7">
          <div className="card glass-card p-4 border-0">
            <h3 className="fw-bold mb-4 text-white">Book Your Ride</h3>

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

            <form onSubmit={handleBooking}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label text-secondary">Pickup Location</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter pickup address"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-secondary">Dropoff Location</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter dropoff address"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-secondary">Pickup Date & Time</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-secondary d-flex justify-content-between">
                    <span>Estimated Distance</span>
                    <span className="text-warning fw-bold">{distance} KM</span>
                  </label>
                  <input
                    type="range"
                    className="form-range mt-2"
                    min="1"
                    max="100"
                    value={distance}
                    onChange={(e) => setDistance(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="mt-4 p-3 bg-dark bg-opacity-50 rounded-3 d-flex justify-content-between align-items-center border border-secondary border-opacity-10">
                <div>
                  <span className="text-secondary d-block">ESTIMATED FARE</span>
                  <small className="text-secondary">(Fare = Price per KM × Distance)</small>
                </div>
                <h2 className="fw-bold text-warning mb-0">${estimatedFare}</h2>
              </div>

              <div className="mt-4">
                <button
                  type="submit"
                  className="btn btn-taxi py-3 px-4 rounded-pill w-100 d-flex justify-content-center align-items-center gap-2"
                  disabled={bookingLoading || cab.status !== 'Available'}
                >
                  {bookingLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status"></span>
                      Booking your ride...
                    </>
                  ) : (
                    <>
                      Confirm Booking Request <i className="bi bi-calendar-check-fill"></i>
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

export default BookCab;
