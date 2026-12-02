const { Router } = require('express');
const procesosController = require('../controllers/procesos.controller');

const router = Router();

router.get('/', procesosController.listarProcesos);
router.get('/:id', procesosController.obtenerProceso);

module.exports = router;