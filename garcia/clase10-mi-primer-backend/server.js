const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');
// inicialización de Express y confi del puerto
const app = express();
const PORT = 3000;
// Permite recibir datos en formato JSON
app.use(express.json());

// Permite servir archivos estáticos desde la carpeta public
app.use(express.static(path.join(__dirname, 'public')));
// Conexión a la base de datos SQLite
const db = new sqlite3.Database('./usuarios.db', (error) => {
    if (error) {
        console.error('Error al conectar con la base de datos:', error.message);
    } else {
        console.log('Conexión exitosa a SQLite');
    }
});
// Crear tabla de usuarios si no existe
db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        correo TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);