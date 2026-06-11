const SalaModel = require('../models/salaModel');

const SalaService = {
    listarSalas: async () => {
        return await SalaModel.getAll();
    },

    buscarPorId: async (id) => {
        const sala = await SalaModel.getById(id);
        if (!sala) {
            throw new Error('Sala não encontrada.');
        }
        return sala;
    },

    cadastrarSala: async (identificacao) => {
        if (!identificacao) {
            throw new Error('O campo identificação é obrigatório.');
        }
        return await SalaModel.create(identificacao);
    }
};

module.exports = SalaService;