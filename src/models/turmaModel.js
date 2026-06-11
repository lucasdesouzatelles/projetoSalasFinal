const db = require('../config/database');

const TurmaModel = {
    getAll: async () => {
        const result = await db.query('SELECT * FROM turma ORDER BY identificacao ASC');
        return result.rows;
    },

    getById: async (id) => {
        const result = await db.query('SELECT * FROM turma WHERE id = $1', [id]);
        return result.rows[0];
    },

    create: async (identificacao) => {
        const result = await db.query(
            'INSERT INTO turma (identificacao) VALUES ($1) RETURNING *',
            [identificacao]
        );
        return result.rows[0];
    }
};

module.exports = TurmaModel;