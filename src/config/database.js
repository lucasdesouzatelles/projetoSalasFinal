const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',      // Usuário padrão do MySQL
    password: process.env.DB_PASSWORD || '',  // Sua senha do MySQL
    database: process.env.DB_NAME || 'projetosalasfinal',
    port: process.env.DB_PORT || 3306,        // Porta padrão do MySQL
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = {
    query: async (text, params = []) => {
        const mysqlText = text.replace(/\$\d+/g, '?');
        const [rows] = await pool.execute(mysqlText, params);
        return { rows };
    }
};