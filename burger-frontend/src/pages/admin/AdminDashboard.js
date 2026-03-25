import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import { FaBox, FaShoppingBag, FaClock, FaCheckCircle, FaTimesCircle, FaDollarSign, FaCalendarDay } from 'react-icons/fa';
import '../../styles/AdminDashboard.css';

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
        <p>Welcome to the admin control panel</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e3f2fd' }}>
            <FaShoppingBag style={{ color: '#2196f3' }} />
          </div>
          <div className="stat-content">
            <h3>{stats?.total_orders || 0}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fff3e0' }}>
            <FaClock style={{ color: '#ff9800' }} />
          </div>
          <div className="stat-content">
            <h3>{stats?.pending_orders || 0}</h3>
            <p>Pending Orders</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e8f5e9' }}>
            <FaBox style={{ color: '#4caf50' }} />
          </div>
          <div className="stat-content">
            <h3>{stats?.processing_orders || 0}</h3>
            <p>Processing</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f1f8e9' }}>
            <FaCheckCircle style={{ color: '#8bc34a' }} />
          </div>
          <div className="stat-content">
            <h3>{stats?.completed_orders || 0}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#ffebee' }}>
            <FaTimesCircle style={{ color: '#f44336' }} />
          </div>
          <div className="stat-content">
            <h3>{stats?.cancelled_orders || 0}</h3>
            <p>Cancelled</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e8eaf6' }}>
            <FaDollarSign style={{ color: '#3f51b5' }} />
          </div>
          <div className="stat-content">
            <h3>${parseFloat(stats?.total_revenue || 0).toFixed(2)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fce4ec' }}>
            <FaCalendarDay style={{ color: '#e91e63' }} />
          </div>
          <div className="stat-content">
            <h3>{stats?.today_orders || 0}</h3>
            <p>Today's Orders</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <Link to="/admin/products" className="action-btn">
            <FaBox />
            <span>Manage Products</span>
          </Link>
          <Link to="/admin/orders" className="action-btn">
            <FaShoppingBag />
            <span>Manage Orders</span>
          </Link>
          <Link to="/admin/categories" className="action-btn">
            <FaBox />
            <span>Manage Categories</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
