const db = require('../config/database'); 

const AgendamentoModel = {
    
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM agendamento');
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM agendamento WHERE id = ?', [id]);
        return rows[0] || null;
    },

    verificarConflito: async (sala_id, horario_inicio, horario_fim) => {
        const query = `
            SELECT id FROM agendamento 
            WHERE sala_id = ? 
            AND (
                (horario_inicio <= ? AND horario_fim > ?) OR
                (horario_inicio < ? AND horario_fim >= ?) OR
                (? <= horario_inicio AND ? > horario_inicio)
            )
        `;
        const [rows] = await db.query(query, [
            sala_id, 
            horario_inicio, horario_inicio, 
            horario_fim, horario_fim,
            horario_inicio, horario_fim
        ]);
        return rows.length > 0;
    },

    create: async (sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim, status) => {
        const query = `
            INSERT INTO agendamento 
            (sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim, status) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(query, [
            sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim, status
        ]);

        const [rows] = await db.query('SELECT * FROM agendamento WHERE id = ?', [result.insertId]);
        return rows[0];
    }
};

module.exports = AgendamentoModel;