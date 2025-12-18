// authMiddleware.js (Data Service)
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config(); 

const JWT_SECRET = process.env.JWT_SECRET; 

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // 401 Unauthorized
        return res.status(401).json({ 
            message: 'Akses ditolak. Token tidak tersedia atau format salah.' 
        });
    }

    const token = authHeader.split(' ')[1]; // Ambil Token

    try {
        // Verifikasi JWT
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // Simpan data user (payload token) di request
        req.user = decoded; 
        
        next();
    } catch (error) {
        // Token tidak valid
        return res.status(401).json({ 
            message: 'Token tidak valid atau kadaluwarsa.' 
        });
    }
};

module.exports = authMiddleware; // Pastikan fungsi di-export