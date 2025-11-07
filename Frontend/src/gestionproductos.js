import React, { useState, useEffect } from 'react';
import api from '../../services/api'; // ¡Importamos nuestro Axios configurado!
import './GestionProductos.css'; // (CSS para la tabla)

function GestionProductos() {
  // --- Estados ---
  // Estado para la lista de productos que viene de la API
  const [productos, setProductos] = useState([]);
  
  // Estado para el formulario de "Nuevo Producto"
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
  });

  // --- Carga Inicial ---
  // Usamos useEffect para cargar los productos cuando el componente se monta
  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      // Usamos 'api', que ya tiene el token inyectado
      const res = await api.get('/productos');
      setProductos(res.data);
    } catch (error) {
      console.error('Error al cargar productos:', error.response?.data?.msg || error.message);
      // Aquí podrías mostrar un error al usuario
    }
  };

  // --- Manejadores de Eventos ---
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ¡Esta llamada solo funcionará si el token es de un "Jefe"!
      // El backend lo validará gracias al middleware 'esJefe'
      const res = await api.post('/productos', formData);
      
      // Si tiene éxito, recargamos la lista para ver el nuevo producto
      cargarProductos();
      
      // Limpiamos el formulario
      setFormData({ nombre: '', descripcion: '', precio: '', stock: '' });

    } catch (error) {
      // Si un "Empleado" intenta, recibirá un error 403 (Prohibido)
      alert('Error al crear producto: ' + (error.response?.data?.msg || error.message));
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      try {
        // Esta llamada también está protegida
        await api.delete(`/productos/${id}`);
        // Recargamos la lista para reflejar el cambio
        cargarProductos();
      } catch (error) {
        alert('Error al eliminar producto: ' + (error.response?.data?.msg || error.message));
      }
    }
  };

  // El formulario de "Modificar / Actualizar Precios" sería
  // muy similar a este 'handleSubmit', pero usaría 'api.put(`/productos/${id}`, ...)'

  // --- Renderizado (JSX) ---
  return (
    <div className="gestion-container">
      <h2>Gestión de Productos (Solo Jefes)</h2>

      {/* --- FORMULARIO PARA CREAR/MODIFICAR --- */}
      <form onSubmit={handleSubmit} className="product-form">
        <h3>Crear Nuevo Producto</h3>
        <input
          name="nombre"
          value={formData.nombre}
          onChange={handleInputChange}
          placeholder="Nombre del Producto"
          required
        />
        <input
          name="precio"
          type="number"
          value={formData.precio}
          onChange={handleInputChange}
          placeholder="Precio"
          required
        />
        <input
          name="stock"
          type="number"
          value={formData.stock}
          onChange={handleInputChange}
          placeholder="Stock Inicial"
          required
        />
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleInputChange}
          placeholder="Descripción (opcional)"
        />
        <button type="submit">Guardar Producto</button>
      </form>

      {/* --- TABLA DE PRODUCTOS EXISTENTES --- */}
      <hr />
      <h3>Inventario Actual</h3>
      <table className="product-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td>${parseFloat(producto.precio).toFixed(2)}</td>
              <td>{producto.stock}</td>
              <td className="acciones">
                <button className="btn-editar">Modificar</button>
                <button
                  className="btn-eliminar"
                  onClick={() => handleEliminar(producto.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GestionProductos;