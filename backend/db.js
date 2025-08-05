const mysql = require('mysql2/promise'); // IMPORTANTE usar /promise
require('dotenv').config();

const db = mysql.createPool({ // usos pool para conexiones simultáneas
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

module.exports = db;
