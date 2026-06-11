const SalaService = require('../services/salaService');

const salaController = {
    listar: async (req, res) => {
        try {
            const salas = await SalaService.listarSalas();
            return res.status(200).json(salas);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    buscarPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const sala = await SalaService.buscarPorId(id);
            return res.status(200).json(sala);
        } catch (error) {
            return res.status(404).json({ error: error.message });
        }
    },

    criar: async (req, res) => {
        try {
            const { identificacao } = req.body;
            const novaSala = await SalaService.cadastrarSala(identificacao);
            return res.status(201).json(novaSala);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
};

module.exports = salaController;