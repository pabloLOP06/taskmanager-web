require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./Config/db');

const app = express();

// Conectar a MongoDB
conectarDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Sirve el frontend HTML/CSS/JS

// Rutas de la API
app.use('/api/tareas', require('./Routes/tareaRoutes'));
app.use('/api/usuarios', require('./Routes/usuarioRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});