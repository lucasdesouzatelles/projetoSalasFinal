const db = require('../config/database');

const AdminModel = {
    getAll: async () => {
        const result = await db.query('SELECT * FROM admin ORDER BY id ASC');
        return result.rows;
    },

    getById: async (id) => {
        const result = await db.query('SELECT * FROM admin WHERE id = $1', [id]);
        return result.rows[0];
    },

    create: async (nome) => {
        const result = await db.query(
            'INSERT INTO admin (nome) VALUES ($1) RETURNING *',
            [nome]
        );
        return result.rows[0];
    }
};

module.exports = AdminModel;