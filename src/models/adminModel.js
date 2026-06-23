const db = require('../config/database');

const AdminModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM admin');
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM admin WHERE id = ?', [id]);
        return rows[0] || null;
    },

    create: async (identificacao) => {
        const query = 'INSERT INTO admin (nome) VALUES (?)';
        const [result] = await db.query(query, [identificacao]);
        const novoId = result.insertId;
        const [rows] = await db.query('SELECT * FROM admin WHERE id = ?', [novoId]);
        return rows[0];
    }
};
module.exports = AdminModel;