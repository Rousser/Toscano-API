import { Sequelize, DataTypes } from "sequelize";
// import { Database } from "sqlite3";

let db;

// Si el servidor de Render nos da una variable de entorno con la URL de la base de datos
if (process.env.DATABASE_URL) {
    console.log("Conectando a PostgreSQL en Render...");
    db = new Sequelize(process.env.DATABASE_URL, {
        dialect: 'postgres',
        protocol: 'postgres',
        logging: false,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false // Requerido por Render para conexiones SSL seguras
            }
        }
    });
} else {
    // Si estamos en nuestra computadora local, seguimos usando SQLite
    console.log("Conectando a SQLite local...");
    db = new Sequelize({
        dialect: 'sqlite',
        storage: 'db.sqlite',
        logging: false
    });
}

// Paso 1: Conexión a SQLite
/*const db = new Sequelize({
 dialect: 'sqlite',
 storage: 'db.sqlite', // Nombre del archivo que se creará
 // logging: false // Opcional: para no saturar la consola con logs de SQL
});*/

const Usuarios = db.define('usuarios', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, allowNull: false, unique: true},
    password: { type: DataTypes.STRING, allowNull: false, }
});

// Paso 2: Definir el modelo (como estara compuesta nuestra tabla)
const Peliculas = db.define('peliculas', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    director: {
        type: DataTypes.STRING,
        defaultValue: false,
        allowNull: true
    },
    duracion: {
        type: DataTypes.STRING,
        defaultValue: false,
        allowNull: true
    },
    puntaje: {
        type: DataTypes.FLOAT,
        defaultValue: 0.0
    },
    año: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
});

async function iniciarDb() {
    // 1. Sincronizr (crear tablas si no existen)
    await db.sync( {alter: true });
    const conteo = await Peliculas.count();

    if (conteo === 0) {
        await Peliculas.create({
            titulo: "Interestelar",
            director: "Christopher Nolan",
            duracion: "2h 49m",
            puntaje: 8.7,
            año: 2014
        });
        console.log("Base de datos vacia. Pelicula inicial ('Interestelar') creda con exito.")
    }
}

iniciarDb();

// Exportamos hacia server.js u otros archivos
export { Peliculas, Usuarios };