const db = require('../config/database');

const TurmaModel = {
    // 1. Listar todas as turmas
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM turma');
        return rows;
    },

    // 2. Buscar turma por ID
    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM turma WHERE id = ?', [id]);
        return rows[0] || null;
    },

    // 3. Cadastrar uma nova turma (Corrigido sem RETURNING *)
    create: async (identificacao, alunos) => {
        const query = 'INSERT INTO turma (identificacao, alunos) VALUES (?, ?)';
        
        // Executa a inserção dos dados da turma
        const [result] = await db.query(query, [identificacao, alunos]);

        // Captura o ID gerado automaticamente (AUTO_INCREMENT)
        const novoId = result.insertId;

        // Busca a turma criada para retornar o objeto estruturado de volta ao cliente
        const [rows] = await db.query('SELECT * FROM turma WHERE id = ?', [novoId]);
        return rows[0];
    }
};

module.exports = TurmaModel;