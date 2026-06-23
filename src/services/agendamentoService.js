const AgendamentoModel = require('../models/agendamentoModel');

const AgendamentoService = {
    
    listarAgendamentos: async () => {
        return await AgendamentoModel.getAll();
    },

    buscarPorId: async (id) => {
        const agendamento = await AgendamentoModel.getById(id);
        if (!agendamento) {
            throw new Error('Agendamento não encontrado.');
        }
        return agendamento;
    },

    reservarSala: async (dados) => {
        const { sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim } = dados;

        if (!sala_id || !professor_id || !turma_id || !horario_inicio || !horario_fim) {
            throw new Error('Todos os campos obrigatórios devem ser preenchidos.');
        }

        if (new Date(horario_inicio) >= new Date(horario_fim)) {
            throw new Error('O horário de fim deve ser posterior ao horário de início.');
        }

        const temConflito = await AgendamentoModel.verificarConflito(sala_id, horario_inicio, horario_fim);
        if (temConflito) {
            throw new Error('Esta sala já está reservada para o horário selecionado.');
        }

        const adminIdFinal = admin_id || 1;
        const statusInicial = 'PENDENTE';

        return await AgendamentoModel.create(
            sala_id,
            professor_id,
            turma_id,
            adminIdFinal,
            horario_inicio,
            horario_fim,
            statusInicial
        );
    }
};

module.exports = AgendamentoService;