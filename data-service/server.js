// server.js (Data Service)
const express = require('express');
const dotenv = require('dotenv');
// 💡 PASTIKAN PATH BENAR: Import Middleware
const authMiddleware = require('./authMiddleware'); // <--- Ini harus di-require

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Data in-memory (contoh data yang dilindungi)
const user_data = {
    'mhs1': [{ id: 1, name: 'Laporan Proyek A' }],
    'mhs2': [{ id: 2, name: 'Laporan Proyek B' }],
};

// Middleware
app.use(express.json());

// 💡 BARIS 30: Health Check (Rute publik/tidak dilindungi)
app.get('/', (req, res) => { // Pastikan handler ini adalah fungsi (req, res) => {...}
    res.send('Data Service OK, running on port 5000.');
});

// --- Rute Terlindungi (Membutuhkan Token) ---

// 💡 Rute GET /data: Menggunakan dua fungsi (authMiddleware, handler)
// Kedua argumen ini harus berupa fungsi.
app.get('/data', authMiddleware, (req, res) => { 
    const { username } = req.user; 
    
    const data = user_data[username] || []; 
    
    res.json({
        message: `Data berhasil diambil untuk user: ${username} (Role: ${req.user.role})`,
        data: data
    });
});

// POST /data: Menambah data milik user yang sedang login
app.post('/data', authMiddleware, (req, res) => {
// ... kode selanjutnya (dipastikan sudah benar jika GET /data benar)
// ...
// ...
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Data Service berjalan di http://localhost:${PORT}`);
});