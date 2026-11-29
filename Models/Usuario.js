const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    correo: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    rol: { type: String, enum: ['estudiante', 'administrador'], default: 'estudiante' },
    activo: { type: Boolean, default: true }
});

module.exports = mongoose.model('Usuario', usuarioSchema);