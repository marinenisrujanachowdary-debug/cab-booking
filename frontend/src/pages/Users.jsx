import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/axios';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/user/all');
      if (res.data && res.data.success) {
        setUsers(res.data.data);
      } else {
        setError('Failed to retrieve user listing.');
      }
    } catch (err) {
      console.error(err);
      setError('Server error loading customer database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to permanently delete user "${userName}"?`)) {
      return;
    }

    try {
      setActionLoading(true);
      const res = await api.delete(`/user/${userId}`);
      if (res.data && res.data.success) {
        alert('User account deleted successfully');
        fetchUsers();
      } else {
        alert(res.data.message || 'Deletion request failed.');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error executing deletion.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="container py-5 fade-in admin-form">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold text-white mb-1">Customer Management</h2>
          <p className="text-secondary mb-0">Browse, edit, and manage registered client profiles</p>
        </div>
        <button onClick={fetchUsers} className="btn btn-outline-info btn-sm px-3 rounded-pill" disabled={loading}>
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh List
        </button>
      </div>

      {error && (
        <div className="alert alert-danger py-3" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-info" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading users...</span>
          </div>
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-5 glass-card">
          <i className="bi bi-people text-secondary display-1 mb-3"></i>
          <h4 className="fw-semibold text-light">No Registered Users</h4>
          <p className="text-secondary">Clients will appear here upon registration.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table glass-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Registered Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((client) => (
                <tr key={client._id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="bg-info bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center text-info fw-bold"
                        style={{ width: '36px', height: '36px' }}
                      >
                        {client.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="fw-semibold text-white">{client.name}</span>
                    </div>
                  </td>
                  <td>{client.email}</td>
                  <td>{client.phone}</td>
                  <td>
                    {client.createdAt
                      ? new Date(client.createdAt).toLocaleDateString([], {
                          dateStyle: 'medium',
                        })
                      : 'N/A'}
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link
                        to={`/admin/users/edit/${client._id}`}
                        className="btn btn-outline-info btn-sm rounded-pill px-3"
                      >
                        <i className="bi bi-pencil-square"></i> Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteUser(client._id, client.name)}
                        className="btn btn-outline-danger btn-sm rounded-pill px-3"
                        disabled={actionLoading}
                      >
                        <i className="bi bi-trash-fill"></i> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Users;
