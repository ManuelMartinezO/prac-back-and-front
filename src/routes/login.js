import jwt from 'jsonwebtoken';
import { Router } from 'express';
import 'dotenv/config';
import db from '../config/database.js';

const router = Router();

router.post('/', (req, res) => {
    const {id} = req.body;
    const user = db.prepare('SELECT user FROM users WHERE id = ?').get(id)?.user;
    const token = jwt.sign({user: user}, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
})

export default router;