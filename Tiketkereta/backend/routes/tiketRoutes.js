// routes/tiketRoutes.js - Routes untuk API tiket
const express = require('express');
const TiketController = require('../controllers/tiketController');

const router = express.Router();

// GET /tiket - Ambil semua tiket
router.get('/', TiketController.getAllTiket);

// GET /tiket/:id - Ambil tiket berdasarkan ID
router.get('/:id', TiketController.getTiketById);

// POST /tiket - Tambah tiket baru
router.post('/', TiketController.addTiket);

// PUT /tiket/:id - Update tiket
router.put('/:id', TiketController.updateTiket);

// DELETE /tiket/:id - Hapus tiket
router.delete('/:id', TiketController.deleteTiket);

module.exports = router;