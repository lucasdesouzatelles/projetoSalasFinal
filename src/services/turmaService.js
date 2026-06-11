const TurmaModel = require('../models/turmaModel');

const TurmaService = {
    listarTurmas: async () => {
        return await TurmaModel.getAll();
    },

    buscarPorId: async (id) => {
        const turma = await TurmaModel.getById(id);
        if (!turma) {
            throw new Error('Turma não encontrada.');
        }
        return turma;
    },

    cadastrarTurma: async (identificacao) => {
        if (!identificacao) {
            throw new Error('O campo identificação é obrigatório.');
        }
        return await TurmaModel.create(identificacao);
    }
};

module.exports = TurmaService;