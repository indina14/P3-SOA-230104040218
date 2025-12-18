// server.js (Authentication Service)
const express = require('express');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET;

// Middleware
app.use(express.json());

// Dummy users
const users = [
    { username: 'mhs1', password: '123456', role: 'user' },
    { username: 'mhs2', password: '123456', role: 'admin' },
];

// Health Check
app.get('/', (req, res) => {
    res.send('Auth Service OK');
});

// Endpoint Login (POST /login)
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        // 401 Unauthorized
        return res.status(401).json({ message: 'Username atau password salah' });
    }

    // Payload token
    const payload = { 
        username: user.username, 
        role: user.role 
    };

    // Generate token
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    res.json({ token, message: 'Login berhasil' });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Auth Service berjalan di http://localhost:${PORT}`);
});