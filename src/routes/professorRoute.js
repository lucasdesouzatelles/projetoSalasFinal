const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');

router.get('/', professorController.listar);
router.get('/:id', professorController.buscarPorId);
router.post('/', professorController.criar);

module.exports = router;