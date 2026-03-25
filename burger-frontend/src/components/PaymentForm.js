import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#32325d',
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#fa755a',
      iconColor: '#fa755a',
    },
  },
};

const PaymentForm = ({ amount, onCardValidated, onPaymentError, processing }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [cardComplete, setCardComplete] = useState(false);

  const handleCardChange = (event) => {
    if (event.error) {
      setError(event.error.message);
    } else {
      setError(null);
    }
    setCardComplete(event.complete);
  };

  const validateAndGetPaymentMethod = async () => {
    if (!stripe || !elements) {
      setError('Stripe is not loaded yet. Please try again.');
      return null;
    }

    const cardElement = elements.getElement(CardElement);

    // Create payment method
    const { error: methodError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (methodError) {
      setError(methodError.message);
      if (onPaymentError) {
        onPaymentError(methodError.message);
      }
      return null;
    }

    return paymentMethod;
  };

  React.useEffect(() => {
    if (onCardValidated) {
      onCardValidated(validateAndGetPaymentMethod, cardComplete);
    }
  }, [cardComplete]);

  return (
    <div className="payment-form">
      <div className="card-element-container" style={{
        padding: '15px',
        border: '1px solid #ced4da',
        borderRadius: '8px',
        marginBottom: '15px',
        backgroundColor: 'white'
      }}>
        <CardElement 
          options={CARD_ELEMENT_OPTIONS}
          onChange={handleCardChange}
        />
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mt-3 text-muted small">
        <strong>💳 Test Card Numbers:</strong>
        <ul className="mb-0 mt-2">
          <li>✅ Success: 4242 4242 4242 4242</li>
          <li>❌ Decline: 4000 0000 0000 0002</li>
          <li>📅 Use any future expiry date and any 3-digit CVC</li>
        </ul>
      </div>
    </div>
  );
};

export default PaymentForm;
