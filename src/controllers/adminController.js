const AdminService = require('../services/adminService');

const adminController = {
    listar: async (req, res) => {
        try {
            const admins = await AdminService.listarAdmins();
            return res.status(200).json(admins);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    buscarPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const admin = await AdminService.buscarPorId(id);
            return res.status(200).json(admin);
        } catch (error) {
            return res.status(404).json({ error: error.message });
        }
    },

    criar: async (req, res) => {
        try {
            const { nome } = req.body;
            const novoAdmin = await AdminService.cadastrarAdmin(nome);
            return res.status(201).json(novoAdmin);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
};

module.exports = adminController;