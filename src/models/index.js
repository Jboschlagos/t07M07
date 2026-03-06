// src/models/index.js
const sequelize = require("../config/db");
const Pelicula = require("./Pelicula");
const Actor = require("./Actor");

// La tabla intermedia — el tornillo que une ambas piezas
const { DataTypes } = require("sequelize");
const PeliculasActores = sequelize.define(
  "PeliculasActores",
  {},
  {
    tableName: "peliculas_actores",
    timestamps: false,
  },
);

// Una película tiene muchos actores
Pelicula.belongsToMany(Actor, {
  through: PeliculasActores, // tabla puente
  foreignKey: "pelicula_id",
  otherKey: "actor_id",
});

// Un actor tiene muchas películas
Actor.belongsToMany(Pelicula, {
  through: PeliculasActores,
  foreignKey: "actor_id",
  otherKey: "pelicula_id",
});

module.exports = { sequelize, Pelicula, Actor, PeliculasActores };
