// controllers/tiketController.js - Controller untuk menangani logika tiket
const TiketModel = require('../models/tiketModel');

class TiketController {
    // Ambil semua tiket
    static getAllTiket(req, res) {
        TiketModel.getAllTiket((err, results) => {
            if (err) {
                return res.status(500).json({ error: 'Gagal mengambil data tiket' });
            }
            res.json(results);
        });
    }

    // Ambil tiket berdasarkan ID
    static getTiketById(req, res) {
        const id = req.params.id;
        TiketModel.getTiketById(id, (err, results) => {
            if (err) {
                return res.status(500).json({ error: 'Gagal mengambil data tiket' });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: 'Tiket tidak ditemukan' });
            }
            res.json(results[0]);
        });
    }

    // Tambah tiket baru
    static addTiket(req, res) {
        const { nama_penumpang, asal, tujuan, tanggal_berangkat, kelas, harga } = req.body;

        // Validasi input sederhana
        if (!nama_penumpang || !asal || !tujuan || !tanggal_berangkat || !kelas || !harga) {
            return res.status(400).json({ error: 'Semua field harus diisi' });
        }

        const tiket = { nama_penumpang, asal, tujuan, tanggal_berangkat, kelas, harga };
        TiketModel.addTiket(tiket, (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Gagal menambah tiket' });
            }
            res.status(201).json({ message: 'Tiket berhasil ditambahkan', id: result.insertId });
        });
    }

    // Update tiket
    static updateTiket(req, res) {
        const id = req.params.id;
        const { nama_penumpang, asal, tujuan, tanggal_berangkat, kelas, harga } = req.body;

        // Validasi input sederhana
        if (!nama_penumpang || !asal || !tujuan || !tanggal_berangkat || !kelas || !harga) {
            return res.status(400).json({ error: 'Semua field harus diisi' });
        }

        const tiket = { nama_penumpang, asal, tujuan, tanggal_berangkat, kelas, harga };
        TiketModel.updateTiket(id, tiket, (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Gagal mengupdate tiket' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Tiket tidak ditemukan' });
            }
            res.json({ message: 'Tiket berhasil diupdate' });
        });
    }

    // Hapus tiket
    static deleteTiket(req, res) {
        const id = req.params.id;
        TiketModel.deleteTiket(id, (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Gagal menghapus tiket' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Tiket tidak ditemukan' });
            }
            res.json({ message: 'Tiket berhasil dihapus' });
        });
    }
}

module.exports = TiketController;