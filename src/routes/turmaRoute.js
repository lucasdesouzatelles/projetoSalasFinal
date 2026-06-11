const express = require('express');
const router = express.Router();
const turmaController = require('../controllers/turmaController');

router.get('/', turmaController.listar);
router.get('/:id', turmaController.buscarPorId);
router.post('/', turmaController.criar);

module.exports = router;