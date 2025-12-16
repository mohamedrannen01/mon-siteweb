// components/Admin/ProtectedRoute.jsx (VERSION CORRIGÉE)
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  // Vérifier l'authentification à chaque rendu
  const isAuthenticated = Boolean(localStorage.getItem('authToken'));

  if (!isAuthenticated) {
    // Sauvegarder l'emplacement demandé pour rediriger après connexion
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;