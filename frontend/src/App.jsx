import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Components & Layouts
import Navbar from './components/Navbar';
import Unav from './components/Unav';
import Anav from './components/Anav';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Uhome from './pages/Uhome';
import Cabs from './pages/Cabs';
import BookCab from './pages/BookCab';
import MyBookings from './pages/MyBookings';
import Alogin from './pages/Alogin';
import Aregister from './pages/Aregister';
import Ahome from './pages/Ahome';
import Users from './pages/Users';
import UserEdit from './pages/UserEdit';
import Bookings from './pages/Bookings';
import Acabs from './pages/Acabs';
import Acabedit from './pages/Acabedit';
import Addcar from './pages/Addcar';
import NotFound from './pages/NotFound';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <>
      {/* Conditionally render Navbars based on user authentication and role */}
      {!user && <Navbar />}
      {user && user.role === 'user' && <Unav />}
      {user && user.role === 'admin' && <Anav />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        
        {/* User Auth */}
        <Route
          path="/login"
          element={
            user && user.role === 'user' ? (
              <Navigate to="/uhome" replace />
            ) : user && user.role === 'admin' ? (
              <Navigate to="/admin/home" replace />
            ) : (
              <Login />
            )
          }
        />
        <Route
          path="/register"
          element={
            user && user.role === 'user' ? (
              <Navigate to="/uhome" replace />
            ) : user && user.role === 'admin' ? (
              <Navigate to="/admin/home" replace />
            ) : (
              <Register />
            )
          }
        />

        {/* User Protected Routes */}
        <Route
          path="/uhome"
          element={
            <ProtectedRoute>
              <Uhome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cabs"
          element={
            <ProtectedRoute>
              <Cabs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookcab/:id"
          element={
            <ProtectedRoute>
              <BookCab />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mybookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        {/* Admin Auth */}
        <Route
          path="/admin/login"
          element={
            user && user.role === 'admin' ? (
              <Navigate to="/admin/home" replace />
            ) : user && user.role === 'user' ? (
              <Navigate to="/uhome" replace />
            ) : (
              <Alogin />
            )
          }
        />
        <Route
          path="/admin/register"
          element={
            user && user.role === 'admin' ? (
              <Navigate to="/admin/home" replace />
            ) : user && user.role === 'user' ? (
              <Navigate to="/uhome" replace />
            ) : (
              <Aregister />
            )
          }
        />

        {/* Admin Protected Routes */}
        <Route
          path="/admin/home"
          element={
            <AdminProtectedRoute>
              <Ahome />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <AdminProtectedRoute>
              <Users />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/users/edit/:id"
          element={
            <AdminProtectedRoute>
              <UserEdit />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <AdminProtectedRoute>
              <Bookings />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/cabs"
          element={
            <AdminProtectedRoute>
              <Acabs />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/cabs/edit/:id"
          element={
            <AdminProtectedRoute>
              <Acabedit />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/addcar"
          element={
            <AdminProtectedRoute>
              <Addcar />
            </AdminProtectedRoute>
          }
        />

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
