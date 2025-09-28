// src/__tests__/LoginPage.test.jsx
import { render, screen } from '@testing-library/react';
import LoginPage from '../pages/LoginPage';
import { AuthProvider } from '../auth/AuthContext';
import { BrowserRouter } from 'react-router-dom';

test('renders login form', () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </BrowserRouter>
  );
  expect(screen.getByPlaceholderText(/Username/i)).toBeInTheDocument();
});
