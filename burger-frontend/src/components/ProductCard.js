import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist, getWishlistItemId } = useWishlist();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, 1);
    } catch (error) {
      alert('Failed to add to cart');
    }
    setAdding(false);
  };

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to wishlist');
      return;
    }

    if (isInWishlist(product.id)) {
      const itemId = getWishlistItemId(product.id);
      await removeFromWishlist(itemId);
    } else {
      await addToWishlist(product.id);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-link">
        <div className="product-image">
          <img 
            src={product.image_url ? `http://127.0.0.1:8000${product.image_url}` : 'https://via.placeholder.com/300x200?text=No+Image'} 
            alt={product.name}
          />
          {!product.in_stock && <div className="out-of-stock-badge">Out of Stock</div>}
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <div className="product-footer">
            <span className="product-price">${parseFloat(product.price).toFixed(2)}</span>
          </div>
        </div>
      </Link>
      <div className="product-actions">
        <button 
          className="btn-add-cart" 
          onClick={handleAddToCart}
          disabled={!product.in_stock || adding}
        >
          <FaShoppingCart /> {adding ? 'Adding...' : 'Add to Cart'}
        </button>
        {isAuthenticated && (
          <button 
            className={`btn-wishlist ${isInWishlist(product.id) ? 'active' : ''}`}
            onClick={handleWishlistToggle}
          >
            {isInWishlist(product.id) ? <FaHeart /> : <FaRegHeart />}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
