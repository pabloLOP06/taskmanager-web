const express = require('express');
const router = express.Router();
const Usuario = require('../Models/Usuario');

// GET: Listar usuarios
router.get('/', async (req, res) => {
    try {
        const usuarios = await Usuario.find().select('-password');
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// POST: Registrar nuevo usuario
router.post('/', async (req, res) => {
    try {
        const nuevoUsuario = new Usuario(req.body);
        const guardado = await nuevoUsuario.save();
        res.status(201).json({
            _id: guardado._id,
            nombre: guardado.nombre,
            correo: guardado.correo,
            rol: guardado.rol
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al registrar (verifica que el correo no esté repetido)' });
    }
});

// POST: Iniciar sesión
router.post('/login', async (req, res) => {
    try {
        const { correo, password } = req.body;
        const usuario = await Usuario.findOne({ correo, password, activo: true });

        if (!usuario) {
            return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
        }

        res.status(200).json({
            _id: usuario._id,
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

module.exports = router;