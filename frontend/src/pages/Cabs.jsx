import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/axios';

const Cabs = () => {
  const [cabs, setCabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCabs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/cars');
      if (res.data && res.data.success) {
        setCabs(res.data.data);
      } else {
        setError('Failed to fetch cabs database.');
      }
    } catch (err) {
      console.error(err);
      setError('Server error loading available cars.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCabs();
  }, []);

  return (
    <div className="container py-5 fade-in">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold text-white mb-1">Our Premium Fleet</h2>
          <p className="text-secondary mb-0">Select your ride from our selection of premium cabs</p>
        </div>
        <button onClick={fetchCabs} className="btn btn-outline-warning btn-sm px-3 rounded-pill">
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh List
        </button>
      </div>

      {error && (
        <div className="alert alert-danger d-flex align-items-center py-3" role="alert">
          <i className="bi bi-exclamation-triangle-fill fs-4 me-2"></i>
          <div>{error}</div>
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading cabs...</span>
          </div>
        </div>
      ) : cabs.length === 0 ? (
        <div className="text-center py-5 glass-card">
          <i className="bi bi-car-button text-secondary display-1 mb-3"></i>
          <h4 className="fw-semibold text-light">No Cabs Available Right Now</h4>
          <p className="text-secondary">Please check back later or contact support.</p>
        </div>
      ) : (
        <div className="row g-4">
          {cabs.map((cab) => {
            const isAvailable = cab.status === 'Available';
            const statusClass =
              cab.status === 'Available'
                ? 'bg-success'
                : cab.status === 'Booked'
                ? 'bg-warning text-dark'
                : 'bg-danger';

            return (
              <div className="col-md-6 col-lg-4" key={cab._id}>
                <div className="card glass-card h-100 overflow-hidden border-0">
                  <div className="position-relative" style={{ height: '200px', backgroundColor: '#1e293b' }}>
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
                        <i className="bi bi-car-front-fill text-secondary" style={{ fontSize: '4rem' }}></i>
                      </div>
                    )}
                    <span className={`position-absolute top-3 end-3 badge ${statusClass} px-3 py-2 rounded-pill fw-semibold`}>
                      {cab.status}
                    </span>
                  </div>

                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h4 className="fw-bold text-white mb-1">{cab.name}</h4>
                      <p className="text-secondary mb-3">{cab.model}</p>

                      <div className="row g-2 mb-4">
                        <div className="col-6">
                          <small className="text-secondary d-block">PLATE NUMBER</small>
                          <span className="text-light fw-medium">{cab.plateNumber}</span>
                        </div>
                        <div className="col-6">
                          <small className="text-secondary d-block">CAPACITY</small>
                          <span className="text-light fw-medium">
                            <i className="bi bi-people me-1"></i> {cab.seats} Seats
                          </span>
                        </div>
                        <div className="col-6">
                          <small className="text-secondary d-block">FUEL TYPE</small>
                          <span className="text-light fw-medium">{cab.fuelType}</span>
                        </div>
                        <div className="col-6">
                          <small className="text-secondary d-block">RATE</small>
                          <span className="text-warning fw-semibold">${cab.pricePerKm}/km</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      {isAvailable ? (
                        <Link
                          to={`/bookcab/${cab._id}`}
                          className="btn btn-taxi w-100 py-2 rounded-pill d-flex align-items-center justify-content-center gap-2"
                        >
                          Book Now <i className="bi bi-arrow-right-short fs-5"></i>
                        </Link>
                      ) : (
                        <button
                          className="btn btn-secondary w-100 py-2 rounded-pill cursor-not-allowed"
                          disabled
                        >
                          Not Available
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Cabs;
