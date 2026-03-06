// public/assets/js/app.js

const API = '';  // mismo origen (localhost:3000)

// ── Mostrar mensajes de estado ──────────────────────────────
function mostrarMsg(id, texto, esError = false) {
    const el = document.getElementById(id);
    el.textContent = texto;
    el.className = 'msg' + (esError ? ' error' : '');
}

// ── CREAR PELÍCULA ──────────────────────────────────────────
async function crearPelicula() {
    const titulo = document.getElementById('p-titulo').value.trim();
    const anio = parseInt(document.getElementById('p-anio').value);
    const director = document.getElementById('p-director').value.trim();

    if (!titulo || !anio) {
        return mostrarMsg('msg-pelicula', '⚠️ Título y año son obligatorios', true);
    }

    try {
        const res = await fetch(`${API}/peliculas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, anio, director }),
        });
        const data = await res.json();

        if (data.ok) {
            mostrarMsg('msg-pelicula', `✅ Película creada con ID: ${data.data.id}`);
            document.getElementById('p-titulo').value = '';
            document.getElementById('p-anio').value = '';
            document.getElementById('p-director').value = '';
            cargarPeliculas(); // refresca la lista automáticamente
        } else {
            mostrarMsg('msg-pelicula', `❌ ${data.mensaje}`, true);
        }
    } catch (err) {
        mostrarMsg('msg-pelicula', '❌ Error de conexión', true);
    }
}

// ── CREAR ACTOR ─────────────────────────────────────────────
async function crearActor() {
    const nombre = document.getElementById('a-nombre').value.trim();
    const fecha_nacimiento = document.getElementById('a-fecha').value;

    if (!nombre || !fecha_nacimiento) {
        return mostrarMsg('msg-actor', '⚠️ Nombre y fecha son obligatorios', true);
    }

    try {
        const res = await fetch(`${API}/actores`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, fecha_nacimiento }),
        });
        const data = await res.json();

        if (data.ok) {
            mostrarMsg('msg-actor', `✅ Actor creado con ID: ${data.data.id}`);
            document.getElementById('a-nombre').value = '';
            document.getElementById('a-fecha').value = '';
            cargarActores(); // refresca la lista automáticamente
        } else {
            mostrarMsg('msg-actor', `❌ ${data.mensaje}`, true);
        }
    } catch (err) {
        mostrarMsg('msg-actor', '❌ Error de conexión', true);
    }
}

// ── ASIGNAR ACTOR A PELÍCULA ────────────────────────────────
async function asignarActor() {
    const pelicula_id = parseInt(document.getElementById('asig-pelicula').value);
    const actor_id = parseInt(document.getElementById('asig-actor').value);

    if (!pelicula_id || !actor_id) {
        return mostrarMsg('msg-asignar', '⚠️ Ingresa ambos IDs', true);
    }

    try {
        const res = await fetch(`${API}/asignar-actor`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pelicula_id, actor_id }),
        });
        const data = await res.json();

        if (data.ok) {
            mostrarMsg('msg-asignar', `✅ ${data.mensaje}`);
            document.getElementById('asig-pelicula').value = '';
            document.getElementById('asig-actor').value = '';
            cargarPeliculas(); // refresca la lista automáticamente
            cargarActores();
        } else {
            mostrarMsg('msg-asignar', `❌ ${data.mensaje}`, true);
        }
    } catch (err) {
        mostrarMsg('msg-asignar', '❌ Error de conexión', true);
    }
}

// ── LISTAR PELÍCULAS ────────────────────────────────────────
async function cargarPeliculas() {
    const contenedor = document.getElementById('lista-peliculas');
    contenedor.innerHTML = '<p class="empty">Cargando...</p>';

    try {
        const res = await fetch(`${API}/peliculas`);
        const data = await res.json();
        const items = data.data;

        if (!items.length) {
            contenedor.innerHTML = '<p class="empty">No hay películas todavía</p>';
            return;
        }

        contenedor.innerHTML = items.map(p => `
      <div class="item">
        <div class="item-titulo">${p.titulo} <span style="color:#888">(${p.anio})</span></div>
        <div class="item-sub">ID: ${p.id} · Dir: ${p.director || 'Sin director'}</div>
        <div style="margin-top:6px">
          ${p.Actors && p.Actors.length
                ? p.Actors.map(a => `<span class="badge-actor">🎭 ${a.nombre}</span>`).join('')
                : '<span class="empty">Sin actores asignados</span>'
            }
        </div>
      </div>
    `).join('');
    } catch (err) {
        contenedor.innerHTML = '<p class="empty" style="color:#f44">Error al cargar</p>';
    }
}

// ── LISTAR ACTORES ──────────────────────────────────────────
async function cargarActores() {
    const contenedor = document.getElementById('lista-actores');
    contenedor.innerHTML = '<p class="empty">Cargando...</p>';

    try {
        const res = await fetch(`${API}/actores`);
        const data = await res.json();
        const items = data.data;

        if (!items.length) {
            contenedor.innerHTML = '<p class="empty">No hay actores todavía</p>';
            return;
        }

        contenedor.innerHTML = items.map(a => `
      <div class="item">
        <div class="item-titulo">${a.nombre}</div>
        <div class="item-sub">ID: ${a.id} · Nació: ${a.fecha_nacimiento}</div>
        <div style="margin-top:6px">
          ${a.Peliculas && a.Peliculas.length
                ? a.Peliculas.map(p => `<span class="badge-actor">🎬 ${p.titulo}</span>`).join('')
                : '<span class="empty">Sin películas asignadas</span>'
            }
        </div>
      </div>
    `).join('');
    } catch (err) {
        contenedor.innerHTML = '<p class="empty" style="color:#f44">Error al cargar</p>';
    }
}

// Cargar las listas al abrir la página
cargarPeliculas();
cargarActores();