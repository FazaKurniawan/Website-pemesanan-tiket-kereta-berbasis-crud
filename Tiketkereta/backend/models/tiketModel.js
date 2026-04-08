// models/tiketModel.js - Model untuk operasi database tiket
const db = require('../config/db');

class TiketModel {
    // Ambil semua tiket
    static getAllTiket(callback) {
        const query = 'SELECT * FROM tiket';
        db.query(query, callback);
    }

    // Ambil tiket berdasarkan ID
    static getTiketById(id, callback) {
        const query = 'SELECT * FROM tiket WHERE id = ?';
        db.query(query, [id], callback);
    }

    // Tambah tiket baru
    static addTiket(tiket, callback) {
        const query = 'INSERT INTO tiket (nama_penumpang, asal, tujuan, tanggal_berangkat, kelas, harga) VALUES (?, ?, ?, ?, ?, ?)';
        const values = [tiket.nama_penumpang, tiket.asal, tiket.tujuan, tiket.tanggal_berangkat, tiket.kelas, tiket.harga];
        db.query(query, values, callback);
    }

    // Update tiket
    static updateTiket(id, tiket, callback) {
        const query = 'UPDATE tiket SET nama_penumpang = ?, asal = ?, tujuan = ?, tanggal_berangkat = ?, kelas = ?, harga = ? WHERE id = ?';
        const values = [tiket.nama_penumpang, tiket.asal, tiket.tujuan, tiket.tanggal_berangkat, tiket.kelas, tiket.harga, id];
        db.query(query, values, callback);
    }

    // Hapus tiket
    static deleteTiket(id, callback) {
        const query = 'DELETE FROM tiket WHERE id = ?';
        db.query(query, [id], callback);
    }
}

module.exports = TiketModel;