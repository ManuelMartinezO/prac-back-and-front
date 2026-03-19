import jwt from 'jsonwebtoken';
import 'dotenv/config';

function verifyToken(req, res, next) {
    try {
        const token = req.headers['authorization'];
        if (!token) return res.status(401).json({ error: 'Token no proporcionado 1' });
        console.log('Auth Header:', token);
        console.log('Token:', token);
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) return res.status(403).json({ error: 'Token inválido' });
            req.user = decoded.user;
            next();
        });
    }
    catch (error) {
        console.error('Error en verifyToken:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
    
}

export default verifyToken;