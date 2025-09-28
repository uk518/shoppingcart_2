// src/context/CartContext.jsx
// src/components/Cart/CartIcon.jsx
import React from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartIcon.css';

const CartIcon = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/cart');
  };

  return (
    <div className="cart-icon" onClick={handleClick}>
      🛒
      {cartItems.length > 0 && (
        <span className="cart-count">{cartItems.length}</span>
      )}
    </div>
  );
};

export default CartIcon;
