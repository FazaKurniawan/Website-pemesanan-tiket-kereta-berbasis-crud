// server.js - Entry point untuk backend
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const tiketRoutes = require('./routes/tiketRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/tiket', tiketRoutes);

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});