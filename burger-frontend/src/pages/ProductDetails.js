import React, { useEffect, useState } from 'react';
import { useParams} from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { productsAPI } from '../services/api';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import '../styles/ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist, getWishlistItemId } = useWishlist();
  const [product, setProduct] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productsAPI.getById(id);
        const productData = response.data.data || response.data;
        setProduct(productData);
        
        // Fetch suggestions from same category
        if (productData.category_id) {
          const suggestionsRes = await productsAPI.getAll({ category_id: productData.category_id });
          const suggestionsData = suggestionsRes.data.data || suggestionsRes.data;
          setSuggestions(Array.isArray(suggestionsData) ? suggestionsData.filter(p => p.id !== parseInt(id)).slice(0, 4) : []);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      alert('Added to cart!');
    } catch (error) {
      alert('Failed to add to cart');
    }
    setAdding(false);
  };

  const handleWishlistToggle = async () => {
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

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  if (!product) {
    return <div className="error-container">Product not found</div>;
  }

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <div className="product-image-large">
          <img 
            src={product.image_url ? `http://127.0.0.1:8000${product.image_url}` : 'https://via.placeholder.com/600x400?text=No+Image'} 
            alt={product.name}
          />
        </div>
        
        <div className="product-details-info">
          <h1 className="product-title">{product.name}</h1>
          <p className="product-price-large">${parseFloat(product.price).toFixed(2)}</p>
          
          <div className="product-description-full">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-status">
            {product.in_stock ? (
              <span className="in-stock">✓ In Stock</span>
            ) : (
              <span className="out-of-stock">✗ Out of Stock</span>
            )}
          </div>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={!product.in_stock}
              >
                -
              </button>
              <input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                disabled={!product.in_stock}
              />
              <button 
                onClick={() => setQuantity(quantity + 1)}
                disabled={!product.in_stock}
              >
                +
              </button>
            </div>
          </div>

          <div className="product-actions-large">
            <button 
              className="btn-add-cart-large" 
              onClick={handleAddToCart}
              disabled={!product.in_stock || adding}
            >
              <FaShoppingCart /> {adding ? 'Adding...' : 'Add to Cart'}
            </button>
            {isAuthenticated && (
              <button 
                className={`btn-wishlist-large ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={handleWishlistToggle}
              >
                {isInWishlist(product.id) ? <FaHeart /> : <FaRegHeart />}
              </button>
            )}
          </div>
        </div>
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-section">
          <h2>You May Also Like</h2>
          <div className="products-grid">
            {suggestions.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
