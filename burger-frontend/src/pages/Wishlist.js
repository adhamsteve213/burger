import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { FaTrash } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import '../styles/Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, fetchWishlist } = useWishlist();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWishlist = async () => {
      await fetchWishlist();
      setLoading(false);
    };
    loadWishlist();
  }, [fetchWishlist]);

  const handleRemove = async (itemId) => {
    if (window.confirm('Remove this item from wishlist?')) {
      await removeFromWishlist(itemId);
    }
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your wishlist is empty</h2>
        <p>Save items you love for later!</p>
        <Link to="/products" className="btn-shop-now">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>
      <p className="wishlist-count">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>
      
      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <div key={item.id} className="wishlist-item">
            <button 
              className="btn-remove-wishlist"
              onClick={() => handleRemove(item.id)}
              title="Remove from wishlist"
            >
              <FaTrash />
            </button>
            <ProductCard product={item.product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
