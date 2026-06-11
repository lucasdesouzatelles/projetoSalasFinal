const AgendamentoModel = require('../models/agendamentoModel');
const AgendamentoService = {

    
    reservarSala: async (dados) => {
    const { sala_id, professor_id, turma_id, admin_id, data, turno } = dados;
        if (!sala_id || !professor_id || !turma_id || !data || !turno) {
            throw new Error('Campos obrigatórios ausentes: sala_id, professor_id, turma_id, data, turno.');
        }

        let horaInicio, horaFim;
        switch (turno.toUpperCase()) {
            case 'MANHA':
                horaInicio = '07:30:00';
                horaFim = '11:45:00';
                break;
            case 'TARDE':
                horaInicio = '13:30:00';
                horaFim = '17:45:00';
                break;
            case 'NOITE':
                horaInicio = '18:30:00';
                horaFim = '22:15:00';
                break;
            default:
                throw new Error('Turno inválido. Escolha entre: MANHA, TARDE ou NOITE.');
        }
        const horario_inicio = `${data} ${horaInicio}`;
        const horario_fim = `${data} ${horaFim}`;

        const existeConflito = await AgendamentoModel.verificarConflito(sala_id, horario_inicio, horario_fim);
        if (existeConflito) {
            throw new Error('Esta sala já está reservada por outro professor neste mesmo horário.');
        }
        const statusInicial = 'APROVADO'; 
        return await AgendamentoModel.create(
            sala_id,
            professor_id,
            turma_id,
            admin_id || 1, 
            horario_inicio,
            horario_fim,
            statusInicial
        );
    },
    listarAgendamentos: async () => {
        return await AgendamentoModel.listarComDetalhes();
    }
};



module.exports = AgendamentoService;