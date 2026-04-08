// config/db.js - Konfigurasi koneksi database MySQL
const mysql = require('mysql2');

// Buat koneksi ke database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Ganti dengan username MySQL Anda
    password: '', // Ganti dengan password MySQL Anda
    database: 'tiket_kereta'
});

// Koneksi ke database
db.connect((err) => {
    if (err) {
        console.error('Error koneksi ke database:', err);
        return;
    }
    console.log('Terhubung ke database MySQL');
});

module.exports = db;