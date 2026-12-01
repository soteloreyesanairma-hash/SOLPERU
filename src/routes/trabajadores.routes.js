const { Router } = require('express');
const trabajadoresController = require('../controllers/trabajador.controller');

const router = Router();

router.get('/', trabajadoresController.listarTrabajador);
router.get('/:id', trabajadoresController.obtenerTrabajador);
router.get('/:id', trabajadoresController.crearTrabajador);
router.get('/:id', trabajadoresController.actualizarTrabajador);

module.exports = router;