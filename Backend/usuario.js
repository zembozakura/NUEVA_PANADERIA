const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const bcrypt = require('bcryptjs');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  rol: {
    // Aquí definimos los perfiles
    type: DataTypes.ENUM('Jefe', 'Empleado'),
    allowNull: false,
    defaultValue: 'Empleado',
  },
}, {
  // --- ¡Magia de Sequelize (Hooks)! ---
  // Esto se ejecuta ANTES de crear o actualizar un usuario
  hooks: {
    beforeSave: async (usuario) => {
      if (usuario.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        usuario.password = await bcrypt.hash(usuario.password, salt);
      }
    },
  },
});

// Método para comparar contraseñas (no se guarda en la BD)
Usuario.prototype.compararPassword = async function (passwordFormulario) {
  return await bcrypt.compare(passwordFormulario, this.password);
};

module.exports = Usuario;