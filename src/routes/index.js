// Todas las rutas se organizan gracias a index.js
const { Router } = require('express');

const votosRoutes = require('./votos.routes');
const trabajadoresRoutes = require('./trabajadores.routes')

const router = Router();

router.use('/votos', votosRoutes);
router.use('/trabajadores', trabajadoresRoutes)

module.exports = router;