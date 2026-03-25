import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';
import { FaSearch, FaTrash, FaUserShield, FaUser } from 'react-icons/fa';
import '../styles/AdminUsers.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getAllUsers();
      setUsers(response.data.data.data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!searchQuery) {
      fetchUsers();
      return;
    }
    try {
      const response = await adminAPI.searchUsers(searchQuery);
      setUsers(response.data.data.data || []);
    } catch (error) {
      console.error('Error searching users:', error);
    }
  };

  const handleRoleToggle = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    if (window.confirm(`Change user role to ${newRole}?`)) {
      try {
        await adminAPI.updateUserRole(userId, newRole);
        alert('User role updated successfully!');
        fetchUsers();
      } catch (error) {
        console.error('Error updating role:', error);
        alert('Failed to update user role');
      }
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminAPI.deleteUser(userId);
        alert('User deleted successfully!');
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert(error.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="admin-users">
      <div className="admin-header">
        <h1>User Management</h1>
        <p>Manage user accounts and roles</p>
      </div>

      <div className="users-toolbar">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name, email, username, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch} className="btn-search">
            <FaSearch /> Search
          </button>
        </div>
        <button onClick={() => { setSearchQuery(''); fetchUsers(); }} className="btn-clear">
          Clear
        </button>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <strong>{user.name}</strong>
                </td>
                <td>{user.email}</td>
                <td>{user.username}</td>
                <td>{user.phone}</td>
                <td>
                  <span className={`role-badge ${user.role === 'admin' ? 'admin-role' : 'user-role'}`}>
                    {user.role === 'admin' ? <FaUserShield /> : <FaUser />}
                    {user.role}
                  </span>
                </td>
                <td>{new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => handleRoleToggle(user.id, user.role)}
                      className="btn-role"
                      title={`Change to ${user.role === 'admin' ? 'user' : 'admin'}`}
                    >
                      {user.role === 'admin' ? 'Make User' : 'Make Admin'}
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="btn-delete"
                      title="Delete user"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="no-users">
            <p>No users found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
