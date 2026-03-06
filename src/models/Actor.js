// src/models/Actor.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Actor = sequelize.define(
  "Actor",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    fecha_nacimiento: {
      type: DataTypes.DATEONLY, // solo fecha, sin hora (ej: 1975-03-22)
      allowNull: false,
    },
  },
  {
    tableName: "actores",
    timestamps: false,
  },
);

module.exports = Actor;
