const db = require('../config/database'); 

const ProfessorModel = {
    getAll: async () => {
        const query = 'SELECT * FROM professor';
        const resultado = await db.query(query);
        
        if (Array.isArray(resultado[0])) return resultado[0];
        if (resultado.rows) return resultado.rows;
        return resultado;
    },

    getById: async (id) => {
        const query = 'SELECT * FROM professor WHERE id = ?';
        const resultado = await db.query(query, [id]);
        
        if (Array.isArray(resultado[0])) return resultado[0][0];
        if (resultado.rows) return resultado.rows[0];
        return resultado[0];
    },

    create: async (nome, email, materia) => {
        const query = 'INSERT INTO professor (nome, email, materia) VALUES (?, ?, ?)';
        const resultado = await db.query(query, [nome, email, materia]);
        
        const info = Array.isArray(resultado) ? resultado[0] : resultado;
        const novoId = info.insertId;

        const busca = await db.query('SELECT * FROM professor WHERE id = ?', [novoId]);
        if (Array.isArray(busca[0])) return busca[0][0];
        return busca[0];
    }
};

module.exports = ProfessorModel;