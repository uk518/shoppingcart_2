// src/shared/Header.jsx
import React from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import CartIcon from '../components/Cart/CartIcon';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <h1 style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>MyShop</h1>
      <CartIcon />
    </header>
  );


  const { user, logout } = useAuth();
 

  const handleLogout = () => {
    logout();              // Clear user from context
    navigate('/login');    // Redirect to login
  };

  return (
    <header className="app-header">
      <h1>🛍️ My Shop</h1>
      {user && (
        <button onClick={handleLogout} style={{ marginLeft: 'auto' }}>
          Logout
        </button>
      )}
    </header>
  );
};

export default Header;
