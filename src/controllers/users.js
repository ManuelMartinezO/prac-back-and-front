import db from '../config/database.js';

// ═══════════════════════════════════════════════════════════════════
//  GET /users
// ═══════════════════════════════════════════════════════════════════

export function getUsers(req, res) {
    const users = db.prepare('SELECT * FROM users').all();
    console.log(users);
    res.json(users);
}

export function getUserById(req, res) {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
}

// ═══════════════════════════════════════════════════════════════════
//  POST /users
// ═══════════════════════════════════════════════════════════════════

export function createUser(req, res) {
    const {user, password} = req.body;
    
    if (!user || !password) {
        return res.status(400).json({error: 'user y password son requeridos'});
    }
    const info = db.prepare('INSERT INTO users (user, password) VALUES (?, ?)').run(user, password);
    res.status(201).json({id: info.lastInsertRowid, user});
}

// ═══════════════════════════════════════════════════════════════════
//  PUT /users/:id
// ═══════════════════════════════════════════════════════════════════

export function updateUser(req, res) {
    const {user, password} = req.body;
    const {id} = req.params;
    const existingUser = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!existingUser) return res.status(404).json({error: 'Usuario no encontrado'});
    db.prepare('UPDATE users SET user = ?, password = ? WHERE id = ?').run(
        user ?? existingUser.user,
        password ?? existingUser.password,
        id
    );
    res.json({message: 'Usuario actualizado'});
}

// ═══════════════════════════════════════════════════════════════════
//  DELETE /users/:id
// ═══════════════════════════════════════════════════════════════════

export function deleteUser(req, res) {
    const {id} = req.params;
    const existingUser = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!existingUser) return res.status(404).json({error: 'Usuario no encontrado'});
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.json({message: 'Usuario eliminado'});
}