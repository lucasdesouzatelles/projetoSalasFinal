const db = require('../config/database');
const AgendamentoModel = {
   
verificarConflito: async (sala_id, horario_inicio, horario_fim) => {
    const query = `
        SELECT COUNT(*) AS total FROM agendamento 
        WHERE sala_id = $1 
          AND status = 'APROVADO'
          AND (
            (horario_inicio < $3 AND horario_fim > $2)
          )
    `;
    const result = await db.query(query, [sala_id, horario_inicio, horario_fim]);
    // Mudamos de .count para .total para bater com o "AS total" da query acima
    return parseInt(result.rows[0].total) > 0;
},
    create: async (sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim, status = 'PENDENTE') => {
        const query = `
            INSERT INTO agendamento (sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *
        `;
        const values = [sala_id, professor_id, turma_id, admin_id, horario_inicio, horario_fim, status];
        const result = await db.query(query, values);
        return result.rows[0];
    },

    listarComDetalhes: async () => {
        const query = `
            SELECT 
                a.id AS agendamento_id,
                p.nome AS nome_professor,
                p.materia AS materia_professor,
                s.identificacao AS nome_sala,
                t.identificacao AS nome_turma,
                a.horario_inicio,
                a.horario_fim,
                a.status,
                adm.nome AS aprovado_por
            FROM agendamento a
            JOIN professor p ON a.professor_id = p.id
            JOIN sala s ON a.sala_id = s.id
            JOIN turma t ON a.turma_id = t.id
            LEFT JOIN admin adm ON a.admin_id = adm.id
            ORDER BY a.horario_inicio ASC
        `;
        const result = await db.query(query);
        return result.rows;
    }
};

module.exports = AgendamentoModel;