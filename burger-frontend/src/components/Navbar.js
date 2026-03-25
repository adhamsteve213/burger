import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaHeart, FaReceipt } from 'react-icons/fa';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  console.log('Navbar - User:', user);
  console.log('Navbar - User Role:', user?.role);
  console.log('Navbar - Is Admin:', user?.role === 'admin');

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setIsMenuOpen(false)}>
          🍔 BurgerShop
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/products?category=burgers" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Burgers
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products?category=sides" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Sides
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products?category=drinks" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Drinks
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products?category=desserts" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Desserts
            </Link>
          </li>
          {user?.role === 'admin' && (
            <>
              <li className="nav-item">
                <Link to="/admin" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/categories" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Categories
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/orders" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Orders
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/users" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Users
                </Link>
              </li>
            </>
          )}
        </ul>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <Link to="/cart" className="nav-icon" title="Cart">
                <FaShoppingCart />
                {cart.count > 0 && <span className="badge">{cart.count}</span>}
              </Link>
              <Link to="/wishlist" className="nav-icon" title="Wishlist">
                <FaHeart />
              </Link>
              <Link to="/orders" className="nav-icon" title="Orders">
                <FaReceipt />
              </Link>
              <div className="user-menu">
                <FaUser className="user-icon" />
                <div className="user-dropdown">
                  <p className="user-name">{user?.name}</p>
                  <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-login">Login</Link>
              <Link to="/signup" className="btn-signup">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
