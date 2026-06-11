const ProfessorModel = require('../models/professorModel');
const ProfessorService = {


    listarProfessores: async () => {
        return await ProfessorModel.getAll();
    },
    buscarPorId: async (id) => {
        const professor = await ProfessorModel.getById(id);
        if (!professor) {
            throw new Error('Professor não encontrado.');
        }
        return professor;
    },
    cadastrarProfessor: async (nome, email, materia) => {
        if (!nome || !email || !materia) {
            throw new Error('Todos os campos (nome, email, materia) são obrigatórios.');
        }
        return await ProfessorModel.create(nome, email, materia);
    }
};





module.exports = ProfessorService;