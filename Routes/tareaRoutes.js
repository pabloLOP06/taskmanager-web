const express = require('express');
const router = express.Router();
const Tarea = require('../Models/Tarea');

// GET: Obtener todas las tareas
router.get('/', async (req, res) => {
    try {
        const tareas = await Tarea.find();
        res.status(200).json(tareas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// POST: Crear una nueva tarea
router.post('/', async (req, res) => {
    try {
        const nuevaTarea = new Tarea(req.body);
        const tareaGuardada = await nuevaTarea.save();
        res.status(201).json(tareaGuardada);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// PATCH: Actualizar parcialmente una tarea (ej. estado o fecha)
router.patch('/:id', async (req, res) => {
    try {
        const tareaActualizada = await Tarea.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(tareaActualizada);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
});

// DELETE: Eliminar una tarea
router.delete('/:id', async (req, res) => {
    try {
        await Tarea.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensaje: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

module.exports = router;