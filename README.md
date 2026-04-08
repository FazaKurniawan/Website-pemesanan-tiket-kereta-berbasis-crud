📌 Deskripsi Umum

Aplikasi ini memungkinkan pengguna (admin atau petugas) untuk:

Menambahkan data pemesanan tiket
Melihat daftar tiket yang sudah dibuat
Mengubah data tiket
Menghapus data tiket

Semua data tersimpan di database dan ditampilkan secara interaktif melalui halaman web.

⚙️ Cara Kerja Sistem

Website ini terdiri dari dua bagian utama:

1. Backend (Server)
Dibangun menggunakan Node.js + Express
Berfungsi sebagai API (penghubung antara frontend dan database)
Menangani semua proses:
Simpan data ke database
Ambil data
Update data
Hapus data
2. Frontend (Tampilan)
Dibuat dengan HTML, CSS, dan JavaScript
Menampilkan:
Form input tiket
Tabel data tiket
Menggunakan Fetch API untuk komunikasi ke backend
3. Database
Menggunakan MySQL
Menyimpan data tiket seperti:
Nama penumpang
Asal & tujuan
Tanggal keberangkatan
Kelas
Harga
🧩 Fitur Utama
✅ 1. Tambah Tiket

User mengisi form → klik simpan → data masuk ke database

✅ 2. Lihat Data Tiket

Semua data ditampilkan dalam bentuk tabel

✅ 3. Edit Tiket

Klik tombol edit → data masuk ke form → bisa diperbarui

✅ 4. Hapus Tiket

Klik tombol hapus → data langsung terhapus dari database

🔗 Alur Sistem (Sederhana)
User input data di form
Frontend kirim request ke backend (POST)
Backend simpan ke database
Data diambil kembali (GET)
Ditampilkan di tabel
🎯 Tujuan Dibuatnya Web Ini
Sebagai sistem sederhana untuk manajemen tiket kereta
Melatih konsep:
CRUD
REST API
Koneksi database
Integrasi frontend & backend
