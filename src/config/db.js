// src/config/db.js
const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME, // peliculas_db
  process.env.DB_USER, // postgres
  process.env.DB_PASS, // tu contraseña
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres", // le decimos que usamos PostgreSQL
    logging: false, // no muestra SQL en consola
  },
);

module.exports = sequelize;
