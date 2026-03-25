import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { checkoutAPI, paymentAPI } from '../services/api';
import PaymentForm from '../components/PaymentForm';
import '../styles/Checkout.css';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_51SLaOfJlorzblLyDWDSrLT5VzN96yJC2ioMaaCO2wdr3A5ZfIKqo3v0SYOmXNp0SB7nS8abRbDefwQA6MGu9uRLx000TzdnnKe');

const Checkout = () => {
  const { user } = useAuth();
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    delivery_address: user?.address || '',
    phone: user?.phone || '',
    payment_method: 'cash'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentIntent, setPaymentIntent] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentMethodValidator, setPaymentMethodValidator] = useState(null);
  const [cardComplete, setCardComplete] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Reset payment form when switching payment methods
    if (e.target.name === 'payment_method') {
      setShowPaymentForm(false);
      setPaymentIntent(null);
      setPaymentMethodValidator(null);
      setCardComplete(false);
      setError('');
    }
  };

  const handleCardValidated = (validator, complete) => {
    setPaymentMethodValidator(() => validator);
    setCardComplete(complete);
  };

  const handlePlaceOrderWithCard = async () => {
    if (!paymentMethodValidator) {
      setError('Payment form is not ready. Please try again.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Get payment method from card form
      const paymentMethod = await paymentMethodValidator();
      
      if (!paymentMethod) {
        setLoading(false);
        return;
      }

      // Create payment intent on backend
      const intentResponse = await paymentAPI.createPaymentIntent({
        amount: total
      });

      const clientSecret = intentResponse.data.client_secret;
      const paymentIntentId = intentResponse.data.payment_intent_id;

      // Confirm payment with Stripe
      const stripe = await stripePromise;
      const { error: confirmError, paymentIntent: confirmedIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: paymentMethod.id
        }
      );

      if (confirmError) {
        setError(confirmError.message);
        setLoading(false);
        return;
      }

      if (confirmedIntent.status === 'succeeded') {
        // Place order with payment intent ID
        const checkoutData = {
          ...formData,
          payment_method: 'card',
          payment_intent_id: paymentIntentId
        };

        const response = await checkoutAPI.checkout(checkoutData);
        const orderData = response.data.data || response.data;
        alert(`Order placed successfully! Order #${orderData.order_number}`);
        await clearCart();
        navigate('/orders');
      } else {
        setError('Payment was not successful. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Payment error:', err);
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // If card payment is selected, show payment form
    if (formData.payment_method === 'card') {
      setShowPaymentForm(true);
      return;
    }

    // Cash on delivery - proceed with checkout
    setLoading(true);

    try {
      const response = await checkoutAPI.checkout(formData);
      const orderData = response.data.data || response.data;
      alert(`Order placed successfully! Order #${orderData.order_number}`);
      await clearCart();
      navigate('/orders');
    } catch (error) {
      console.error('Checkout error:', error);
      setError(error.response?.data?.message || 'Checkout failed. Please try again.');
    }
    setLoading(false);
  };

  if (cart.items.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add items to your cart before checking out.</p>
      </div>
    );
  }

  const deliveryFee = 5.00;
  const total = parseFloat(cart.total) + deliveryFee;

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      
      <div className="checkout-container">
        <div className="checkout-form-section">
          <h2>Delivery Information</h2>
          {error && <div className="error-message">{error}</div>}
          
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label htmlFor="delivery_address">Delivery Address *</label>
              <textarea
                id="delivery_address"
                name="delivery_address"
                value={formData.delivery_address}
                onChange={handleChange}
                required
                rows="3"
                placeholder="Enter your delivery address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label>Payment Method *</label>
              <div className="payment-methods">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="payment_method"
                    value="cash"
                    checked={formData.payment_method === 'cash'}
                    onChange={handleChange}
                    disabled={loading || showPaymentForm}
                  />
                  <span>Cash on Delivery</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="payment_method"
                    value="card"
                    checked={formData.payment_method === 'card'}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <span>Credit/Debit Card</span>
                </label>
              </div>
            </div>

            {formData.payment_method === 'card' && showPaymentForm ? (
              <div className="payment-form-container">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#333' }}>💳 Enter Card Details</h3>
                <Elements stripe={stripePromise}>
                  <PaymentForm
                    amount={total}
                    onCardValidated={handleCardValidated}
                    onPaymentError={(error) => setError(error)}
                    processing={loading}
                  />
                </Elements>
                <div className="payment-actions" style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
                  <button 
                    type="button" 
                    className="btn-back"
                    onClick={() => {
                      setShowPaymentForm(false);
                      setPaymentMethodValidator(null);
                      setCardComplete(false);
                    }}
                    disabled={loading}
                    style={{
                      flex: '1',
                      padding: '14px 20px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      opacity: loading ? 0.6 : 1,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    ← Back
                  </button>
                  <button 
                    type="button" 
                    className="btn-place-order-card"
                    onClick={handlePlaceOrderWithCard}
                    disabled={loading || !cardComplete}
                    style={{
                      flex: '2',
                      padding: '14px 20px',
                      backgroundColor: loading || !cardComplete ? '#cccccc' : '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: loading || !cardComplete ? 'not-allowed' : 'pointer',
                      opacity: loading || !cardComplete ? 0.6 : 1,
                      transition: 'all 0.3s ease',
                      boxShadow: loading || !cardComplete ? 'none' : '0 4px 12px rgba(40, 167, 69, 0.3)',
                      transform: loading ? 'scale(0.98)' : 'scale(1)'
                    }}
                  >
                    {loading ? '⏳ Processing Payment...' : `🛒 Place Order - $${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            ) : (
              <button type="submit" className="btn-place-order" disabled={loading}>
                {loading ? '⏳ Processing...' : formData.payment_method === 'card' ? '→ Continue to Payment' : '🛒 Place Order'}
              </button>
            )}
          </form>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          <div className="order-items">
            {cart.items.map((item) => (
              <div key={item.id} className="order-item">
                <span className="item-name">
                  {item.product.name} x {item.quantity}
                </span>
                <span className="item-price">
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${parseFloat(cart.total).toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Fee:</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
