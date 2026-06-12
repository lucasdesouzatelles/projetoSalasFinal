const AdminModel = require('../models/adminModel');

const AdminService = {
    listarAdmins: async () => {
        return await AdminModel.getAll();
    },

    buscarPorId: async (id) => {
        const admin = await AdminModel.getById(id);
        if (!admin) {
            throw new Error('Administrador não encontrado.');
        }
        return admin;
    },

    cadastrarAdmin: async (nome) => {
        if (!nome) {
            throw new Error('O campo nome é obrigatório.');
        }
        return await AdminModel.create(nome);
    }
};

module.exports = AdminService;