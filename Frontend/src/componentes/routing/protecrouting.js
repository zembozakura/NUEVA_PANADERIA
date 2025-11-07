import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

// Este componente recibe el "rol" requerido para acceder
const ProtectedRoute = ({ rolRequerido }) => {
  const { isAuthenticated, usuario } = useContext(AuthContext);

  // 1. ¿Está logueado?
  if (!isAuthenticated) {
    // Si no, fuera al login
    return <Navigate to="/login" />;
  }

  // 2. ¿Se requiere un rol específico? (ej. "Jefe")
  if (rolRequerido && usuario.rol !== rolRequerido) {
    // Si no tiene el rol, lo mandamos al dashboard (o una pág "No autorizado")
    return <Navigate to="/admin/dashboard" />;
  }

  // 3. ¡Pasó las validaciones! Renderizamos el componente hijo
  // (ej. GestionProductos)
  return <Outlet />;
};

export default ProtectedRoute;