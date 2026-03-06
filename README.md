# 🎬 Blockbuster App — Relación N-N con Sequelize

Aplicación Node.js + Express + Sequelize + PostgreSQL  
Modela la relación muchos a muchos entre Películas y Actores.

---

## ✅ Requisitos previos

- Node.js instalado
- PostgreSQL instalado y corriendo

---

## ⚙️ Paso 1 — Crear la base de datos

Abre PostgreSQL y ejecuta:

```sql
CREATE DATABASE peliculas_db;
```

---

## ⚙️ Paso 2 — Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto con estos datos:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=peliculas_db
DB_USER=postgres
DB_PASS=tu_contraseña
PORT=3000
```

---

## ⚙️ Paso 3 — Instalar dependencias

```bash
npm install
```

---

## 🚀 Paso 4 — Iniciar el servidor

```bash
npm start
```

Al arrancar verás:

```
✅ Base de datos sincronizada — tablas listas
🚀 Servidor corriendo en http://localhost:3000
```

Sequelize crea automáticamente las tablas `peliculas`, `actores` y `peliculas_actores`.

---

## 🌱 Paso 5 — Poblar con datos de prueba (opcional)

```bash
node seed.js
```

Inserta 6 películas, 8 actores y sus asignaciones.

---

## 🌐 Endpoints disponibles

| Método | URL            | Descripción                                      |
| ------ | -------------- | ------------------------------------------------ |
| GET    | /peliculas     | Lista todas las películas con sus actores        |
| POST   | /peliculas     | Crea una película nueva                          |
| GET    | /actores       | Lista todos los actores con sus películas        |
| POST   | /actores       | Crea un actor nuevo                              |
| POST   | /asignar-actor | Asigna un actor a una película (con transacción) |

---

## 📦 Ejemplos de body para POST

**POST /peliculas**

```json
{ "titulo": "Titanic", "anio": 1997, "director": "James Cameron" }
```

**POST /actores**

```json
{ "nombre": "Leonardo DiCaprio", "fecha_nacimiento": "1974-11-11" }
```

**POST /asignar-actor**

```json
{ "pelicula_id": 1, "actor_id": 1 }
```

---

## 🗂️ Estructura del proyecto

```
peliculas-actores/
├── public/
│   ├── index.html              → Frontend
│   └── assets/
│       ├── css/style.css       → Estilos Blockbuster
│       └── js/app.js           → Lógica fetch
├── src/
│   ├── config/
│   │   └── db.js               → Conexión Sequelize
│   ├── models/
│   │   ├── Pelicula.js         → Modelo tabla peliculas
│   │   ├── Actor.js            → Modelo tabla actores
│   │   └── index.js            → Asociaciones N-N
│   └── routes/
│       ├── peliculas.js        → GET y POST /peliculas
│       ├── actores.js          → GET y POST /actores
│       └── asignar.js          → POST /asignar-actor con transacción
├── seed.js                     → Datos de prueba
├── server.js                   → Servidor principal
├── .env                        → Variables de entorno (no subir a Git)
├── .env.example                → Plantilla de variables
└── package.json
```

---

## 📸 Pantallazos de evidencia

### Listado de películas con actores (GET /peliculas)

![Listado de películas](public/assets/img/crearPeliculas.png)

### Creación de actor exitosa (POST /actores)

![Actor creado](public/assets/img/actorCreadoId13.png)

### Asignación de actor a película (POST /asignar-actor)

![Asignar actor](public/assets/img/asignarPeliculaActor.png)

### Error 400 — actor ya asignado (transacción)

![Error 400](public/assets/img/error400.png)
