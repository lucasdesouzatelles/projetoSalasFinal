const db = require('../config/database');

const SalaModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM sala');
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM sala WHERE id = ?', [id]);
        return rows[0] || null;
    },

    create: async (identificacao) => {
        const query = 'INSERT INTO sala (identificacao) VALUES (?)';
        
        const [result] = await db.query(query, [identificacao]);

        const novoId = result.insertId;

        const [rows] = await db.query('SELECT * FROM sala WHERE id = ?', [novoId]);
        return rows[0];
    }
};

module.exports = SalaModel;