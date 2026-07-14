import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="hero-banner d-flex align-items-center">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center text-lg-start fade-in">
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3 fs-7 uppercase tracking-wider">
              🚕 The Premium Cab Booking Service
            </span>
            <h1 className="display-3 fw-bold text-white mb-3">
              Your Ride, Your <span className="text-warning">Way</span>. Anytime, Anywhere.
            </h1>
            <p className="lead text-secondary mb-4">
              Book clean, modern, and reliable cabs at the click of a button. Experience 
              transparent pricing, verified drivers, and ultimate traveling comfort.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <Link to="/register" className="btn btn-taxi btn-lg px-4 py-3 rounded-pill fs-6 d-flex align-items-center justify-content-center gap-2">
                Get Started Now <i className="bi bi-arrow-right-circle-fill fs-5"></i>
              </Link>
              <Link to="/login" className="btn btn-outline-light btn-lg px-4 py-3 rounded-pill fs-6">
                Sign In to Account
              </Link>
            </div>
          </div>
          <div className="col-lg-6 d-none d-lg-block text-center fade-in">
            {/* Visual illustration containing stylized vehicle graphics */}
            <div className="position-relative d-inline-block p-4">
              <div
                className="position-absolute top-50 start-50 translate-middle bg-warning rounded-circle opacity-10 filter-blur"
                style={{ width: '400px', height: '400px', filter: 'blur(80px)', zIndex: 0 }}
              ></div>
              <i
                className="bi bi-taxi-front text-warning"
                style={{ fontSize: '18rem', position: 'relative', zIndex: 1 }}
              ></i>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-5 pt-5 border-top border-secondary border-opacity-10 text-center">
          <div className="col-md-4">
            <div className="card glass-card p-4 h-100 border-0">
              <div className="mb-3 text-warning">
                <i className="bi bi-cash-coin fs-1"></i>
              </div>
              <h4 className="fw-semibold">Affordable Rates</h4>
              <p className="text-secondary mb-0">
                Enjoy complete transparency with zero hidden costs. Rates computed per kilometer.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card glass-card p-4 h-100 border-0">
              <div className="mb-3 text-warning">
                <i className="bi bi-shield-check fs-1"></i>
              </div>
              <h4 className="fw-semibold">Safe & Reliable</h4>
              <p className="text-secondary mb-0">
                All drivers and cabs are verified. Full emergency response and GPS tracking enabled.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card glass-card p-4 h-100 border-0">
              <div className="mb-3 text-warning">
                <i className="bi bi-clock-history fs-1"></i>
              </div>
              <h4 className="fw-semibold">24/7 Availability</h4>
              <p className="text-secondary mb-0">
                Reserve your ride at any hour of the day or night. We are always operational.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
