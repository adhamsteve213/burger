import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import '../styles/Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = async (itemId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      await updateQuantity(itemId, newQuantity);
    }
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Remove this item from cart?')) {
      await removeItem(itemId);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Clear all items from cart?')) {
      await clearCart();
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cart.items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <p>Add some delicious items to your cart!</p>
        <Link to="/products" className="btn-shop-now">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <button onClick={handleClearCart} className="btn-clear-cart">Clear Cart</button>
      </div>

      <div className="cart-container">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.id} className="cart-item">
              <img 
                src={item.product.image_url ? `http://127.0.0.1:8000${item.product.image_url}` : 'https://via.placeholder.com/100'} 
                alt={item.product.name}
                className="cart-item-image"
              />
              <div className="cart-item-details">
                <h3>{item.product.name}</h3>
                <p className="cart-item-price">${parseFloat(item.price).toFixed(2)} each</p>
              </div>
              <div className="cart-item-quantity">
                <button 
                  onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                  className="quantity-btn"
                >
                  <FaMinus />
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button 
                  onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                  className="quantity-btn"
                >
                  <FaPlus />
                </button>
              </div>
              <div className="cart-item-subtotal">
                ${(parseFloat(item.price) * item.quantity).toFixed(2)}
              </div>
              <button 
                onClick={() => handleRemoveItem(item.id)}
                className="btn-remove-item"
                title="Remove item"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Items ({cart.count}):</span>
            <span>${parseFloat(cart.total).toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery:</span>
            <span>$5.00</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${(parseFloat(cart.total) + 5).toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout} className="btn-checkout">
            Proceed to Checkout
          </button>
          <Link to="/products" className="btn-continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
