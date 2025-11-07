// Primero, en tu index.js, envuelve la App:
// ReactDOM.render(
//   <React.StrictMode>
//     <AuthProvider>  <-- ¡AQUÍ!
//       <App />
//     </AuthProvider> <-- ¡AQUÍ!
//   </React.StrictMode>,
//   document.getElementById('root')
// );

// -------------------
// Luego, en frontend/src/App.js:

import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Componentes
import Login from './components/auth/Login';
import GestionProductos from './components/admin/GestionProductos';
import ProtectedRoute from './components/routing/ProtectedRoute';

// Páginas simples para el ejemplo
const LandingPage = () => <h2>Página Pública (Landing Page)</h2>;
const Dashboard = () => {
  const { usuario, logout } = useContext(AuthContext);
  return (
    <div>
      <h2>Dashboard (Bienvenido, {usuario.nombre})</h2>
      <p>Tu rol es: {usuario.rol}</p>
      <button onClick={logout}>Cerrar Sesión</button>
      <br />
      <Link to="/admin/productos">Ir a Productos (Solo Jefes)</Link>
    </div>
  );
};


function App() {
  return (
    <Router>
      <Routes>
        {/* --- RUTAS PÚBLICAS --- */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* --- RUTAS PRIVADAS (requieren solo estar logueado) --- */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          {/* Aquí irían las rutas de Empleado, ej: <Route path="/admin/ventas" ... /> */}
        </Route>

        {/* --- RUTAS DE JEFE (requieren rol "Jefe") --- */}
        <Route element={<ProtectedRoute rolRequerido="Jefe" />}>
          <Route path="/admin/productos" element={<GestionProductos />} />
          {/* Aquí irían las otras rutas de Jefe:
          <Route path="/admin/usuarios" element={<GestionUsuarios />} />
          <Route path="/admin/caja" element={<CierreDeCaja />} />
          */}
        </Route>

      </Routes>
    </Router>
  );
}

export default App;