// src/routes/peliculas.js
const express = require('express');
const router = express.Router();
const { Pelicula, Actor } = require('../models');

// GET /peliculas — lista todas las películas con sus actores
router.get('/', async (req, res) => {
  try {
    const peliculas = await Pelicula.findAll({
      include: {
        model: Actor,
        through: { attributes: [] },
      },
    });
    res.status(200).json({ ok: true, data: peliculas });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener películas' });
  }
});

// POST /peliculas — crea una película nueva
// Body esperado: { titulo, anio, director }
router.post('/', async (req, res) => {
  const { titulo, anio, director } = req.body;

  if (!titulo || !anio) {
    return res.status(400).json({ ok: false, mensaje: 'titulo y anio son obligatorios' });
  }

  try {
    const pelicula = await Pelicula.create({ titulo, anio, director });
    res.status(201).json({ ok: true, data: pelicula });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear película' });
  }
});

module.exports = router; 