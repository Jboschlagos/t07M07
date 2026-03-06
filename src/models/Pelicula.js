const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Pelicula = sequelize.define('Pelicula', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  anio: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  director: {                        // ← línea nueva
    type: DataTypes.STRING(120),
    allowNull: true,   // opcional, no obligatorio
  },
}, {
  tableName: 'peliculas',
  timestamps: false,
});

module.exports = Pelicula;