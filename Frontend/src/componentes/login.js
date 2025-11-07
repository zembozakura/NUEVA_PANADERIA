import React, { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom'; // Para redirigir
import { AuthContext } from '../../context/AuthContext';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  // Si ya está logueado, redirigir al dashboard
  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" />;
  }

  const { email, password } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Limpiar errores previos
    try {
      await login(email, password);
      // El login fue exitoso, el AuthProvider actualizó el estado.
      // Ahora redirigimos al dashboard.
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message); // Mostrar el error (ej. "Credenciales inválidas")
    }
  };

  return (
    <div className="login-container"> {/* Aplica tu CSS aquí */}
      <h2>Iniciar Sesión</h2>
      <p>Accede a tu panel de gestión</p>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            required
          />
        </div>
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}

export default Login;