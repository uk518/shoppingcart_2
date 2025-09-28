// src/pages/CartPage.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';


const CartPage = () => {
    const navigate = useNavigate();
  const { cartItems, removeFromCart, clearCart , increaseQuantity,decreaseQuantity} = useCart();
  const getTotalPrice = (item) => (item.price * item.quantity).toFixed(2);
  const totalCartAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  
  return (
    <div style={{ padding: '2rem' }}>
        {/* ✅ Back Button */}
    <button
      onClick={() => navigate('/')}
      style={{
        marginBottom: '1rem',
        padding: '0.5rem 1rem',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    >
      ← Back to Products
    </button>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cartItems.map((item) => (
              <li key={item.id} style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '1rem' }}>
                <h4>{item.name}</h4>
                <p>Price: ${item.price.toFixed(2)}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                </div>
                <p style={{ marginTop: '0.5rem' }}>
                  Total: ${getTotalPrice(item)}
                </p>

              
                <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                <button
  onClick={() => navigate('/checkout')}
  style={{
    marginTop: '1rem',
    padding: '0.6rem 1.2rem',
    backgroundColor: 'green',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  }}
>
  Proceed to Checkout
</button>

                <button onClick={() => removeFromCart(item.id)} style={{ marginTop: '0.5rem' }}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
            <strong>Total Amount:</strong> ${totalCartAmount.toFixed(2)}
          </p>
          <button onClick={clearCart} style={{ marginTop: '1rem' }}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;

