// middlewares/logger.js
const logger = (req, res, next) => {
    console.log(`[Registro] Petición entrante: ${req.method} a la ruta ${req.url}`);
    next(); // Pasa al siguiente proceso
};

module.exports = logger;