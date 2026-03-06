// src/routes/actores.js
const express = require("express");
const router = express.Router();
const { Actor, Pelicula } = require("../models");

// GET /actores — lista todos los actores con sus películas
router.get("/", async (req, res) => {
  try {
    const actores = await Actor.findAll({
      include: {
        model: Pelicula,
        through: { attributes: [] },
      },
    });
    res.status(200).json({ ok: true, data: actores });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: "Error al obtener actores" });
  }
});

// POST /actores — crea un actor nuevo
// Body esperado: { nombre, fecha_nacimiento }
router.post("/", async (req, res) => {
  const { nombre, fecha_nacimiento } = req.body;

  if (!nombre || !fecha_nacimiento) {
    return res
      .status(400)
      .json({
        ok: false,
        mensaje: "nombre y fecha_nacimiento son obligatorios",
      });
  }

  try {
    const actor = await Actor.create({ nombre, fecha_nacimiento });
    res.status(201).json({ ok: true, data: actor });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: "Error al crear actor" });
  }
});

module.exports = router;
