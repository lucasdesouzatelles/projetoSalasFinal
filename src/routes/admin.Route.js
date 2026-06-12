const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/', adminController.listar);
router.get('/:id', adminController.buscarPorId);
router.post('/', adminController.criar);

module.exports = router;
