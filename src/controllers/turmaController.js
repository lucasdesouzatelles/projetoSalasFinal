const TurmaService = require('../services/turmaService');

const turmaController = {
    listar: async (req, res) => {
        try {
            const turmas = await TurmaService.listarTurmas();
            return res.status(200).json(turmas);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    buscarPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const turma = await TurmaService.buscarPorId(id);
            return res.status(200).json(turma);
        } catch (error) {
            return res.status(404).json({ error: error.message });
        }
    },

    criar: async (req, res) => {
        try {
            const { identificacao } = req.body;
            const novaTurma = await TurmaService.cadastrarTurma(identificacao);
            return res.status(201).json(novaTurma);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
};

module.exports = turmaController;