// controllers/contactoController.js
const conexion = require('../services/db');

// Esta es la lógica para tu ruta POST
const enviarContacto = (req, res) => {
    const { nombre, email, mensaje } = req.body;
    
    const sql = 'INSERT INTO contactos (nombre, email, mensaje) VALUES (?, ?, ?)';
    conexion.query(sql, [nombre, email, mensaje], (error, resultados) => {
        if (error) {
            console.error('Error al guardar los datos:', error);
            res.status(500).send('Error en el servidor.');
        } else {
            console.log('Datos guardados correctamente.');
            res.status(201).send('Datos recibidos y guardados exitosamente.');
        }
    });
};

// Esta es la lógica para una ruta GET de prueba
const estadoServidor = (req, res) => {
    res.status(200).send('El servidor backend está funcionando.');
};

module.exports = { enviarContacto, estadoServidor };