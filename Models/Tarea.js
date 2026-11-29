const mongoose = require('mongoose');

const tareaSchema = new mongoose.Schema({
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: false },
    titulo: { type: String, required: true },
    materia: { type: String, required: true },
    descripcion: { type: String },
    fechaEntrega: { type: String, required: true },
    estado: { type: String, enum: ['pendiente', 'en proceso', 'completada'], default: 'pendiente' }
});

module.exports = mongoose.model('Tarea', tareaSchema);