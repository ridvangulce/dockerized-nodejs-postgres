const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    host: 'db',
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_INTERNAL_PORT,
})

const getAllProducts = async () => {
    const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
    return result.rows;
}
module.exports = {
    getAllProducts,
}