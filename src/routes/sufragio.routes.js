const { Router } = require('express');
const sufragioController = require('../controllers/sufragio.controller');

const router = Router();

router.get('/dni/:dni', sufragioController.buscarPorDni);
router.get('/procesos', sufragioController.listarProcesosHabilitados);
router.get('/procesos/:id/candidatos', sufragioController.listarCandidatos);

module.exports = router;