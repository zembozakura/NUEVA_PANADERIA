import React, { createContext, useReducer, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // Necesitas instalar: npm install jwt-decode
import api from '../services/api'; // El axios que creamos antes

// Definimos la forma inicial del estado
const initialState = {
  token: localStorage.getItem('token'),
  usuario: null,
  isAuthenticated: false,
};

// Creamos el Contexto
export const AuthContext = createContext();

// Reducer: una función pura para manejar cambios de estado
function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        token: action.payload.token,
        usuario: action.payload.usuario,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      localStorage.removeItem('token');
      return {
        ...state,
        token: null,
        usuario: null,
        isAuthenticated: false,
      };
    default:
      return state;
  }
}

// El Proveedor: El componente que "envuelve" la App
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Efecto para cargar el usuario si el token ya existe (al recargar la pág.)
  useEffect(() => {
    if (state.token) {
      try {
        const usuarioDecodificado = jwtDecode(state.token).usuario;
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { token: state.token, usuario: usuarioDecodificado },
        });
      } catch (e) {
        // Token inválido o expirado
        dispatch({ type: 'LOGOUT' });
      }
    }
  }, []); // El array vacío [] significa que solo se ejecuta 1 vez al cargar

  // --- Funciones de Acción ---

  // Función de Login (será llamada por el componente Login)
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const token = res.data.token;
      
      // Decodificamos el token para obtener el payload (id, nombre, rol)
      const usuarioDecodificado = jwtDecode(token).usuario;

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { token, usuario: usuarioDecodificado },
      });
    } catch (error) {
      console.error('Error de login:', error.response.data.msg);
      // Aquí podrías setear un estado de error para mostrar en el formulario
      throw new Error(error.response.data.msg || 'Error al iniciar sesión');
    }
  };

  // Función de Logout
  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state, // token, usuario, isAuthenticated
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};