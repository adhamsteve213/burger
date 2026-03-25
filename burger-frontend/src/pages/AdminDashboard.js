import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../services/api';
import { FaBox, FaClock, FaTruck, FaCheckCircle, FaTimesCircle, FaDollarSign, FaShoppingBag } from 'react-icons/fa';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back! Here's your business overview.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon"><FaBox /></div>
          <div className="stat-details">
            <h3>{stats?.total_orders || 0}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon"><FaClock /></div>
          <div className="stat-details">
            <h3>{stats?.pending_orders || 0}</h3>
            <p>Pending Orders</p>
          </div>
        </div>

        <div className="stat-card preparing">
          <div className="stat-icon"><FaShoppingBag /></div>
          <div className="stat-details">
            <h3>{stats?.preparing_orders || 0}</h3>
            <p>Preparing</p>
          </div>
        </div>

        <div className="stat-card delivery">
          <div className="stat-icon"><FaTruck /></div>
          <div className="stat-details">
            <h3>{stats?.out_for_delivery_orders || 0}</h3>
            <p>Out for Delivery</p>
          </div>
        </div>

        <div className="stat-card delivered">
          <div className="stat-icon"><FaCheckCircle /></div>
          <div className="stat-details">
            <h3>{stats?.delivered_orders || 0}</h3>
            <p>Delivered</p>
          </div>
        </div>

        <div className="stat-card cancelled">
          <div className="stat-icon"><FaTimesCircle /></div>
          <div className="stat-details">
            <h3>{stats?.cancelled_orders || 0}</h3>
            <p>Cancelled</p>
          </div>
        </div>

        <div className="stat-card revenue">
          <div className="stat-icon"><FaDollarSign /></div>
          <div className="stat-details">
            <h3>${parseFloat(stats?.total_revenue || 0).toFixed(2)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        <div className="stat-card today">
          <div className="stat-icon"><FaBox /></div>
          <div className="stat-details">
            <h3>{stats?.today_orders || 0}</h3>
            <p>Today's Orders</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <Link to="/admin/orders" className="action-card">
            <FaBox />
            <h3>Manage Orders</h3>
            <p>View and update order statuses</p>
          </Link>
          <Link to="/admin/products" className="action-card">
            <FaShoppingBag />
            <h3>Manage Products</h3>
            <p>Add, edit, or delete products</p>
          </Link>
          <Link to="/admin/categories" className="action-card">
            <FaClock />
            <h3>Manage Categories</h3>
            <p>Organize your product categories</p>
          </Link>
          <Link to="/admin/users" className="action-card">
            <FaCheckCircle />
            <h3>Manage Users</h3>
            <p>View and manage user accounts</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
