import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import PrivateRoute from './auth/PrivateRoute';
import ProductDetailPage from './pages/ProductDetailPage'; // ✅ new
import CartPage from './pages/CartPage'; // ✅ Import this
import CheckoutPage from './pages/CheckoutPage'; // ✅ import

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <HomePage />
          </PrivateRoute>
        }
      />
      <Route
        path="/product/:id"
        element={
          <PrivateRoute>
             <ProductDetailPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/product/:id"
        element={
          <PrivateRoute>
            <ProductDetailPage />
          </PrivateRoute>
        }
      />
      <Route
  path="/cart"
  element={
    <PrivateRoute>

      <CartPage />
    </PrivateRoute>
  }
/>


<Route
  path="/checkout"
  element={
    <PrivateRoute>
      <CheckoutPage />
    </PrivateRoute>
  }
/>

    </Routes>
  );
};

export default App;
