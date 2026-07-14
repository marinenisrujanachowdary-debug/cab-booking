import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Anav = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-3 px-4">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-info" to="/admin/home">
          <i className="bi bi-shield-lock-fill me-2 fs-3 text-info"></i>
          <span className="text-white fs-4">Admin</span>
          <span className="text-info fs-4">Panel</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNavbar"
          aria-controls="adminNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="adminNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-info' : 'text-light'}`}
                to="/admin/home"
              >
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-info' : 'text-light'}`}
                to="/admin/users"
              >
                Manage Users
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-info' : 'text-light'}`}
                to="/admin/cabs"
              >
                Manage Cabs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-info' : 'text-light'}`}
                to="/admin/bookings"
              >
                Bookings
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active text-info text-info' : 'text-light'}`}
                to="/admin/addcar"
              >
                Add Cab
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <span className="text-light fs-6">
              Admin: <span className="text-info fw-semibold">{user?.name}</span>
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

export default Anav;
