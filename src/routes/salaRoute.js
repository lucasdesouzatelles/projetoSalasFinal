const express = require('express');
const router = express.Router();
const salaController = require('../controllers/salaController');

router.get('/', salaController.listar);
router.get('/:id', salaController.buscarPorId);
router.post('/', salaController.criar);

module.exports = router;