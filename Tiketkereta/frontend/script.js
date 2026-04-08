// script.js - JavaScript untuk frontend
const API_BASE_URL = 'http://localhost:3000/tiket';

// Elemen DOM
const form = document.getElementById('tiket-form');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tiketIdInput = document.getElementById('tiket-id');
const tbody = document.getElementById('tiket-tbody');

// Load data tiket saat halaman dimuat
document.addEventListener('DOMContentLoaded', loadTiket);

// Event listener untuk form
form.addEventListener('submit', handleFormSubmit);
cancelBtn.addEventListener('click', resetForm);

// Fungsi untuk memuat data tiket
async function loadTiket() {
    try {
        const response = await fetch(API_BASE_URL);
        const tiket = await response.json();
        displayTiket(tiket);
    } catch (error) {
        showAlert('Gagal memuat data tiket', 'danger');
    }
}

// Fungsi untuk menampilkan tiket di tabel
function displayTiket(tiket) {
    tbody.innerHTML = '';
    tiket.forEach(t => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${t.id}</td>
            <td>${t.nama_penumpang}</td>
            <td>${t.asal}</td>
            <td>${t.tujuan}</td>
            <td>${t.tanggal_berangkat}</td>
            <td>${t.kelas}</td>
            <td>Rp ${parseFloat(t.harga).toLocaleString()}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editTiket(${t.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteTiket(${t.id})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Fungsi untuk menangani submit form
async function handleFormSubmit(e) {
    e.preventDefault();
    const tiketData = getFormData();
    const id = tiketIdInput.value;

    try {
        if (id) {
            // Update tiket
            await fetch(`${API_BASE_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tiketData)
            });
            showAlert('Tiket berhasil diupdate', 'success');
        } else {
            // Tambah tiket baru
            await fetch(API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tiketData)
            });
            showAlert('Tiket berhasil ditambahkan', 'success');
        }
        resetForm();
        loadTiket();
    } catch (error) {
        showAlert('Gagal menyimpan tiket', 'danger');
    }
}

// Fungsi untuk edit tiket
async function editTiket(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        const tiket = await response.json();
        populateForm(tiket);
        formTitle.textContent = 'Edit Tiket';
        submitBtn.textContent = 'Update Tiket';
        cancelBtn.style.display = 'inline-block';
    } catch (error) {
        showAlert('Gagal memuat data tiket untuk edit', 'danger');
    }
}

// Fungsi untuk hapus tiket
async function deleteTiket(id) {
    if (confirm('Apakah Anda yakin ingin menghapus tiket ini?')) {
        try {
            await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
            showAlert('Tiket berhasil dihapus', 'success');
            loadTiket();
        } catch (error) {
            showAlert('Gagal menghapus tiket', 'danger');
        }
    }
}

// Fungsi untuk mendapatkan data dari form
function getFormData() {
    return {
        nama_penumpang: document.getElementById('nama_penumpang').value,
        asal: document.getElementById('asal').value,
        tujuan: document.getElementById('tujuan').value,
        tanggal_berangkat: document.getElementById('tanggal_berangkat').value,
        kelas: document.getElementById('kelas').value,
        harga: document.getElementById('harga').value
    };
}

// Fungsi untuk mengisi form dengan data tiket
function populateForm(tiket) {
    tiketIdInput.value = tiket.id;
    document.getElementById('nama_penumpang').value = tiket.nama_penumpang;
    document.getElementById('asal').value = tiket.asal;
    document.getElementById('tujuan').value = tiket.tujuan;
    document.getElementById('tanggal_berangkat').value = tiket.tanggal_berangkat;
    document.getElementById('kelas').value = tiket.kelas;
    document.getElementById('harga').value = tiket.harga;
}

// Fungsi untuk reset form
function resetForm() {
    form.reset();
    tiketIdInput.value = '';
    formTitle.textContent = 'Tambah Tiket Baru';
    submitBtn.textContent = 'Tambah Tiket';
    cancelBtn.style.display = 'none';
}

// Fungsi untuk menampilkan alert
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.querySelector('.container').prepend(alertDiv);
    setTimeout(() => alertDiv.remove(), 3000);
}