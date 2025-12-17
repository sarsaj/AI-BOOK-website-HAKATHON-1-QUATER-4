const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const connectionString = process.env.NEON_DB_URL;

console.log("Testing connection to:", connectionString ? "URL found" : "URL MISSING");

const pool = new Pool({
    connectionString: connectionString,
});

pool.connect()
    .then(client => {
        console.log("Connected successfully!");
        return client.query('SELECT NOW()')
            .then(res => {
                console.log("Time from DB:", res.rows[0]);
                client.release();
                process.exit(0);
            });
    })
    .catch(err => {
        console.error("Connection error:", err);
        process.exit(1);
    });
