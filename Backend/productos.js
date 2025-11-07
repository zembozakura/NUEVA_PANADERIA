const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Tu archivo de conexión

const Producto = sequelize.define('Producto', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2), // Ej: 12345678.99
    allowNull: false,
    defaultValue: 0.0,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
}, {
  timestamps: true, // Agrega createdAt y updatedAt
});

module.exports = Producto;