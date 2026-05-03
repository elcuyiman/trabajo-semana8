// routes/contactoRoutes.js
const express = require('express');
const router = express.Router();
const { enviarContacto, estadoServidor } = require('../controllers/contactoController');

// Definiendo 1 GET y 1 POST como pide la pauta
router.get('/status', estadoServidor);
router.post('/enviar', enviarContacto);

module.exports = router;