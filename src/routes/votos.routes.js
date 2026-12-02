const { Router } = require('express');
const votosController = require('../controllers/votos.controller');

const router = Router();

router.get('/', votosController.listarVotos);
router.get('/:id', votosController.obtenerVoto);
router.post('/', votosController.registrarVoto);

module.exports = router;