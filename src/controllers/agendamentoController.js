const AgendamentoService = require('../services/agendamentoService');

const agendamentoController = {
    criar: async (req, res) => {
        try {
            const novoAgendamento = await AgendamentoService.reservarSala(req.body);
            return res.status(201).json({
                message: 'Sala reservada com sucesso!',
                dados: novoAgendamento
            });
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    },

    listar: async (req, res) => {
        try {
            const agendamentos = await AgendamentoService.listarAgendamentos();
            return res.status(200).json(agendamentos);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
};

module.exports = agendamentoController;