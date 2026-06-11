const express = require('express');
const router = express.Router();
const agendamentoController = require('../controllers/agendamentoController');

router.post('/', agendamentoController.criar);
router.get('/', agendamentoController.listar);

module.exports = router;