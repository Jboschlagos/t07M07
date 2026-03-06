// src/routes/asignar.js
const express = require("express");
const router = express.Router();
const { sequelize, Pelicula, Actor, PeliculasActores } = require("../models");

// POST /asignar-actor
// Body esperado: { pelicula_id, actor_id }
router.post("/", async (req, res) => {
  const { pelicula_id, actor_id } = req.body;

  if (!pelicula_id || !actor_id) {
    return res
      .status(400)
      .json({ ok: false, mensaje: "pelicula_id y actor_id son obligatorios" });
  }

  try {
    // Abrimos la transacción — como abrir el presupuesto antes de ejecutar la obra
    const resultado = await sequelize.transaction(async (t) => {
      // 1. ¿Existe la película?
      const pelicula = await Pelicula.findByPk(pelicula_id, { transaction: t });
      if (!pelicula) throw new Error("Película no encontrada");

      // 2. ¿Existe el actor?
      const actor = await Actor.findByPk(actor_id, { transaction: t });
      if (!actor) throw new Error("Actor no encontrado");

      // 3. ¿Ya están asignados?
      const yaExiste = await PeliculasActores.findOne({
        where: { pelicula_id, actor_id },
        transaction: t,
      });
      if (yaExiste) throw new Error("El actor ya está asignado a esa película");

      // 4. Crear el vínculo en la tabla intermedia
      await PeliculasActores.create(
        { pelicula_id, actor_id },
        { transaction: t },
      );

      return { pelicula: pelicula.titulo, actor: actor.nombre };
    });
    // Si llegamos aquí → COMMIT automático ✅

    res.status(201).json({
      ok: true,
      mensaje: `Actor "${resultado.actor}" asignado a "${resultado.pelicula}" correctamente`,
    });
  } catch (error) {
    // Si algo falló → ROLLBACK automático ❌
    console.error(error.message);
    res.status(400).json({ ok: false, mensaje: error.message });
  }
});

module.exports = router;
