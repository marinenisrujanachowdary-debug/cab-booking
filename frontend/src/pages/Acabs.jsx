import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/axios';

const Acabs = () => {
  const [cabs, setCabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchCabs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/cars');
      if (res.data && res.data.success) {
        setCabs(res.data.data);
      } else {
        setError('Failed to fetch cabs list.');
      }
    } catch (err) {
      console.error(err);
      setError('Server error loading vehicles database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCabs();
  }, []);

  const handleDeleteCab = async (cabId, cabName) => {
    if (!window.confirm(`Are you sure you want to permanently delete cab "${cabName}" from the system?`)) {
      return;
    }

    try {
      setActionLoading(true);
      const res = await api.delete(`/cars/${cabId}`);
      if (res.data && res.data.success) {
        alert('Cab deleted successfully');
        fetchCabs();
      } else {
        alert(res.data.message || 'Deletion request failed.');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error occurred while deleting cab.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="container py-5 fade-in admin-form">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-5 gap-3">
        <div>
          <h2 className="fw-bold text-white mb-1">Cabs Fleet Directory</h2>
          <p className="text-secondary mb-0">Manage vehicle details, upload images, or review service status</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/admin/addcar" className="btn btn-info btn-admin px-3 rounded-pill d-flex align-items-center gap-1">
            <i className="bi bi-plus-lg"></i> Add New Cab
          </Link>
          <button onClick={fetchCabs} className="btn btn-outline-info btn-sm px-3 rounded-pill" disabled={loading}>
            <i className="bi bi-arrow-clockwise"></i>
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger py-3" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-info" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading fleet...</span>
          </div>
        </div>
      ) : cabs.length === 0 ? (
        <div className="text-center py-5 glass-card">
          <i className="bi bi-car-front text-secondary display-1 mb-3"></i>
          <h4 className="fw-semibold text-light">No Vehicles Registered</h4>
          <p className="text-secondary">Click "Add New Cab" to input your first vehicle.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table glass-table">
            <thead>
              <tr>
                <th>Vehicle Details</th>
                <th>Plate Number</th>
                <th>Capacity</th>
                <th>Fuel type</th>
                <th>Rate / KM</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cabs.map((cab) => {
                const statusColor =
                  cab.status === 'Available'
                    ? 'bg-success'
                    : cab.status === 'Booked'
                    ? 'bg-warning text-dark'
                    : 'bg-danger';

                return (
                  <tr key={cab._id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded overflow-hidden bg-dark d-none d-sm-block"
                          style={{ width: '80px', height: '50px' }}
                        >
                          {cab.image ? (
                            <img
                              src={`http://localhost:5000/${cab.image}`}
                              alt={cab.name}
                              className="w-100 h-100 object-fit-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=120&auto=format&fit=crop';
                              }}
                            />
                          ) : (
                            <i className="bi bi-car-front-fill text-secondary d-flex h-100 justify-content-center align-items-center"></i>
                          )}
                        </div>
                        <div>
                          <strong className="text-white d-block">{cab.name}</strong>
                          <span className="text-secondary">{cab.model}</span>
                        </div>
                      </div>
                    </td>
                    <td>{cab.plateNumber}</td>
                    <td>{cab.seats} Seats</td>
                    <td>{cab.fuelType}</td>
                    <td className="text-warning fw-semibold">${cab.pricePerKm}</td>
                    <td>
                      <span className={`badge ${statusColor} px-3 py-2 rounded-pill fw-semibold`}>
                        {cab.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Link
                          to={`/admin/cabs/edit/${cab._id}`}
                          className="btn btn-outline-info btn-sm rounded-pill px-3"
                        >
                          <i className="bi bi-pencil-square"></i> Edit
                        </Link>
                        <button
                          onClick={() => handleDeleteCab(cab._id, cab.name)}
                          className="btn btn-outline-danger btn-sm rounded-pill px-3"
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

export default Acabs;
