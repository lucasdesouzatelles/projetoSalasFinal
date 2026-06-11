const ProfessorService = require('../services/professorService');

const professorController = {
    listar: async (req, res) => {
        try {
            const professores = await ProfessorService.listarProfessores();
            return res.status(200).json(professores);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    buscarPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const professor = await ProfessorService.buscarPorId(id);
            return res.status(200).json(professor);
        } catch (error) {
            return res.status(404).json({ error: error.message });
        }
    },

    criar: async (req, res) => {
        try {
            const { nome, email, materia } = req.body;
            const novoProfessor = await ProfessorService.cadastrarProfessor(nome, email, materia);
            return res.status(201).json(novoProfessor);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
};

module.exports = professorController;