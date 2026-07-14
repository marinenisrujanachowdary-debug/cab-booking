import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-3 px-4">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-primary" to="/">
          <i className="bi bi-taxi-front-fill me-2 fs-3 text-warning"></i>
          <span className="text-white fs-4">Cab</span>
          <span className="text-warning fs-4">Book</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#publicNavbar"
          aria-controls="publicNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="publicNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active text-warning' : 'text-light'}`} to="/">
                Home
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-2">
            <Link className="btn btn-outline-light btn-sm px-3 rounded-pill" to="/login">
              User Login
            </Link>
            <Link className="btn btn-warning btn-sm px-3 rounded-pill text-dark fw-semibold" to="/register">
              User Register
            </Link>
            <div className="vr text-secondary mx-2 my-1" style={{ height: '24px' }}></div>
            <Link className="btn btn-outline-info btn-sm px-3 rounded-pill" to="/admin/login">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
