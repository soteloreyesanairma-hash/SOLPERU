// Todas las rutas se organizan gracias a index.js
const { Router } = require('express');

const votosRoutes = require('./votos.routes');
const trabajadoresRoutes = require('./trabajadores.routes')
const procesosRoutes = require('./procesos.routes')
const sufragioRoutes = require('./sufragio.routes')

const router = Router();

router.use('/votos', votosRoutes);
router.use('/trabajadores', trabajadoresRoutes)
router.use('/procesos', procesosRoutes)
router.use('/sufragio', sufragioRoutes)

module.exports = router;