import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/axios';

const Addcar = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [model, setModel] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [seats, setSeats] = useState('');
  const [fuelType, setFuelType] = useState('Petrol');
  const [pricePerKm, setPricePerKm] = useState('');
  const [status, setStatus] = useState('Available');
  const [imageFile, setImageFile] = useState(null);

  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !model || !plateNumber || !seats || !pricePerKm) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!imageFile) {
      setError('Please upload a vehicle image file.');
      return;
    }

    try {
      setSubmitLoading(true);

      const formData = new FormData();
      formData.append('name', name);
      formData.append('model', model);
      formData.append('plateNumber', plateNumber);
      formData.append('seats', Number(seats));
      formData.append('fuelType', fuelType);
      formData.append('pricePerKm', Number(pricePerKm));
      formData.append('status', status);
      formData.append('image', imageFile);

      const res = await api.post('/cars', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data && res.data.success) {
        setSuccess('New cab added to the fleet successfully!');
        setTimeout(() => {
          navigate('/admin/cabs');
        }, 1500);
      } else {
        setError(res.data.message || 'Failed to register new cab.');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 'Server error. Plate number might already be in use.'
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="container py-5 fade-in admin-form">
      <div className="mb-4">
        <Link to="/admin/cabs" className="text-secondary text-decoration-none d-flex align-items-center gap-1">
          <i className="bi bi-arrow-left"></i> Back to Fleet Manager
        </Link>
      </div>

      <div className="card glass-card border-0 p-4 mx-auto" style={{ maxWidth: '700px' }}>
        <h3 className="fw-bold mb-4 text-white">Add New Cab</h3>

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
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label text-secondary">Brand Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Toyota, Ford..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Model</label>
              <input
                type="text"
                className="form-control"
                placeholder="Camry, Explorer..."
                value={model}
                onChange={(e) => setModel(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Plate Number</label>
              <input
                type="text"
                className="form-control"
                placeholder="ABC-123"
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Capacity (Seats)</label>
              <input
                type="number"
                className="form-control"
                min="1"
                placeholder="4"
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Fuel Type</label>
              <select
                className="form-select"
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                required
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Rate ($ Per KM)</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                placeholder="1.80"
                value={pricePerKm}
                onChange={(e) => setPricePerKm(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Initial Operational Status</label>
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                required
              >
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label text-secondary">Upload Vehicle Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                required
              />
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end mt-5">
            <Link to="/admin/cabs" className="btn btn-outline-light rounded-pill px-4">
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
                  Registering...
                </>
              ) : (
                <>
                  Register Vehicle <i className="bi bi-plus-circle-fill"></i>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Addcar;
