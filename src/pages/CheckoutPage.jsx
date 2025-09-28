import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const paymentMethods = [
  { id: 'gpay', label: 'Google Pay' },
  { id: 'phonepe', label: 'PhonePe' },
  { id: 'card', label: 'Debit/Credit Card' },
  { id: 'cod', label: 'Cash on Delivery' },
];

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const [selected, setSelected] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePaymentClick = (method) => {
    setSelected(method);
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      setTimeout(() => {
        navigate('/');
      }, 2000);
    }, 1500); // Simulate payment delay
  };

  if (orderPlaced) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>✅ Order Placed Successfully!</h2>
      <p>Thank you for shopping with us!</p>

      {/* ✅ Continue Shopping Button */}
      <button
        onClick={() => navigate('/')}
        style={{
          marginTop: '1rem',
          padding: '0.6rem 1.2rem',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        🛍️ Continue Shopping
      </button>
    </div>
  );
}


  return (
    <div style={{ padding: '2rem' }}>
      <h2>Checkout</h2>
      <p><strong>Amount Due:</strong> ${totalAmount.toFixed(2)}</p>

      <h3>Select a Payment Method</h3>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            onClick={() => handlePaymentClick(method.id)}
            style={{
              border: selected === method.id ? '2px solid green' : '1px solid #ccc',
              padding: '1rem',
              borderRadius: '8px',
              cursor: 'pointer',
              width: '180px',
              textAlign: 'center',
              backgroundColor: selected === method.id ? '#e6ffe6' : '#fff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            {method.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutPage;
