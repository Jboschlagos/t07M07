// seed.js
const { sequelize, Pelicula, Actor, PeliculasActores } = require('./src/models');

const seed = async () => {
    try {
        // Sincronizamos la BD
        await sequelize.sync({ alter: true });
        console.log('✅ BD sincronizada');

        // Limpiamos las tablas antes de insertar
        await PeliculasActores.destroy({ truncate: true, cascade: true });
        await Pelicula.destroy({ truncate: true, cascade: true });
        await Actor.destroy({ truncate: true, cascade: true });
        console.log('🧹 Tablas limpiadas');

        // Creamos películas
        const [pulpFiction, forrestGump, elPadrino, elClub, matrix, gladiador] = await Pelicula.bulkCreate([
            { titulo: 'Pulp Fiction', anio: 1994, director: 'Quentin Tarantino' },
            { titulo: 'Forrest Gump', anio: 1994, director: 'Robert Zemeckis' },
            { titulo: 'El Padrino', anio: 1972, director: 'Francis Ford Coppola' },
            { titulo: 'El Club de la Pelea', anio: 1999, director: 'David Fincher' },
            { titulo: 'The Matrix', anio: 1999, director: 'Lana Wachowski' },
            { titulo: 'Gladiador', anio: 2000, director: 'Ridley Scott' },
        ]);
        console.log('🎬 Películas creadas');

        const [travolta, hanks, pacino, keitel, pitt, norton, reeves, crowe] = await Actor.bulkCreate([
            { nombre: 'John Travolta', fecha_nacimiento: '1954-02-18' },
            { nombre: 'Tom Hanks', fecha_nacimiento: '1956-07-09' },
            { nombre: 'Al Pacino', fecha_nacimiento: '1940-04-25' },
            { nombre: 'Harvey Keitel', fecha_nacimiento: '1939-05-13' },
            { nombre: 'Brad Pitt', fecha_nacimiento: '1963-12-18' },
            { nombre: 'Edward Norton', fecha_nacimiento: '1969-08-18' },
            { nombre: 'Keanu Reeves', fecha_nacimiento: '1964-09-02' },
            { nombre: 'Russell Crowe', fecha_nacimiento: '1964-04-07' },
        ]);
        console.log('🎭 Actores creados');

        // Asignamos actores a películas
        await PeliculasActores.bulkCreate([
            { pelicula_id: pulpFiction.id, actor_id: travolta.id },
            { pelicula_id: pulpFiction.id, actor_id: keitel.id },
            { pelicula_id: forrestGump.id, actor_id: hanks.id },
            { pelicula_id: elPadrino.id, actor_id: pacino.id },
            { pelicula_id: elClub.id, actor_id: pitt.id },
            { pelicula_id: matrix.id, actor_id: reeves.id },
            { pelicula_id: gladiador.id, actor_id: crowe.id },
        ]);
        console.log('🔗 Actores asignados a películas');

        console.log('✅ Seed completado con éxito');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error en el seed:', error.message);
        process.exit(1);
    }
};

seed();