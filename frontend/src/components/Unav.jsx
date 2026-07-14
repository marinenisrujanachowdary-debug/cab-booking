import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Unav = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-3 px-4">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/uhome">
          <i className="bi bi-taxi-front-fill me-2 fs-3 text-warning"></i>
          <span className="text-white fs-4">Cab</span>
          <span className="text-warning fs-4">Book</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#userNavbar"
          aria-controls="userNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="userNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-warning' : 'text-light'}`}
                to="/uhome"
              >
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-warning' : 'text-light'}`}
                to="/cabs"
              >
                Browse Cabs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-warning' : 'text-light'}`}
                to="/mybookings"
              >
                My Bookings
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <span className="text-light fs-6">
              Welcome, <span className="text-warning fw-semibold">{user?.name}</span>
            </span>
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm px-3 rounded-pill d-flex align-items-center gap-1"
            >
              <i className="bi bi-box-arrow-right"></i> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Unav;
