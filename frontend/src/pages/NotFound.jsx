import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center text-center fade-in"
      style={{ minHeight: '80vh' }}
    >
      <div className="mb-4">
        <i className="bi bi-compass text-warning" style={{ fontSize: '7rem' }}></i>
      </div>
      <h1 className="display-2 fw-bold text-white mb-2">404</h1>
      <h3 className="fw-semibold text-secondary mb-4">Destination Not Found</h3>
      <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '500px' }}>
        The route you are trying to reach does not exist or may have been moved. Let us help you navigate back.
      </p>
      <Link to="/" className="btn btn-taxi px-4 py-2 rounded-pill">
        <i className="bi bi-house-door-fill me-2"></i> Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
