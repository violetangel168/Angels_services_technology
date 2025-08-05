// src/components/PrivateRoute.jsx
import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';

import { getToken, getUsuario } from '../utils/auth';

function PrivateRoute({ children }) {
  const token = getToken();
  const usuario = getUsuario();
  const location = useLocation();

  if (!token || !usuario) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Protección de rutas según el rol
  const esRutaAdmin = location.pathname.startsWith('/admin');
  if (esRutaAdmin && usuario.rol !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default PrivateRoute;