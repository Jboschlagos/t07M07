// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { sequelize } = require('./src/models');

// Importamos las rutas
const peliculasRouter = require('./src/routes/peliculas');
const actoresRouter = require('./src/routes/actores');
const asignarRouter = require('./src/routes/asignar');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ───────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Rutas ─────────────────────────────────────
app.use('/peliculas', peliculasRouter);
app.use('/actores', actoresRouter);
app.use('/asignar-actor', asignarRouter);

// ── Arrancar ──────────────────────────────────
sequelize.sync({ alter: true })
    .then(() => {
        console.log('✅ Base de datos sincronizada — tablas listas');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Error al conectar:', err.message);
    });