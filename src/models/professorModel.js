const db = require('../config/database');
const ProfessorModel = {
    getAll: async () => {
        const result = await db.query('SELECT * FROM professor ORDER BY id ASC');
        return result.rows;
    },
    getById: async (id) => {
        const result = await db.query('SELECT * FROM professor WHERE id = $1', [id]);
        return result.rows[0];
    },
    create: async (nome, email, materia) => {
        const result = await db.query(
            'INSERT INTO professor (nome, email, materia) VALUES ($1, $2, $3) RETURNING *',
            [nome, email, materia]
        );
        return result.rows[0];
    }
};
module.exports = ProfessorModel;