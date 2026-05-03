// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Importar rutas y middlewares propios
const contactoRoutes = require('./routes/contactoRoutes');
const logger = require('./middlewares/logger');

const app = express();
const puerto = 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(logger); // Usamos el middleware que creaste

// Conectar las rutas
app.use('/', contactoRoutes);

// Arranca el servidor
app.listen(puerto, () => {
    console.log(`Servidor backend escuchando en http://localhost:${puerto}`);
});