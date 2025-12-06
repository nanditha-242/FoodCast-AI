import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children } : { children: JSX.Element }) {
  const raw = localStorage.getItem('foodcast_user');
  if (!raw) return <Navigate to="/login" replace />;
  return children;
}
