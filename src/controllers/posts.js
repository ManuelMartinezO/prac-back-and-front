import db from "../config/database.js";

// ═══════════════════════════════════════════════════════════════════
//  GET /posts
// ═══════════════════════════════════════════════════════════════════

export function getPosts(req, res) {
    const posts = db.prepare(`
        SELECT posts.*, users.user AS author
        FROM posts
        JOIN users ON posts.user_id = users.id
    `).all();
    res.json(posts);
}

export function getPostById(req, res) {
    const post = db.prepare(`
        SELECT posts.*, users.user AS author
        FROM posts
        JOIN users ON posts.user_id = users.id
        WHERE posts.id = ?
    `).get(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    res.json(post);
}

export function getPostsByUserId(req, res) {
    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    const posts = db.prepare('SELECT * FROM posts WHERE user_id = ?').all(req.params.id);
    res.json(posts);
}

// ═══════════════════════════════════════════════════════════════════
//  POST /posts
// ═══════════════════════════════════════════════════════════════════

export function createPost(req, res) {
    const { title, content, user_id } = req.body;
    if (!title || !content || !user_id) {
        return res.status(400).json({ error: 'title, content y user_id son requeridos' });
    }
    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(user_id);
    if (!user) return res.status(404).json({ error: 'El usuario no existe' });
    const info = db.prepare('INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)').run(title, content, user_id);
    res.status(201).json({ id: info.lastInsertRowid, title, content, user_id });
}

// ═══════════════════════════════════════════════════════════════════
//  PUT /posts/:id
// ═══════════════════════════════════════════════════════════════════

export function updatePost(req, res) {
    const { title, content } = req.body;
    const { id } = req.params;
    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    db.prepare('UPDATE posts SET title = ?, content = ? WHERE id = ?').run(
        title ?? post.title,
        content ?? post.content,
        id
    );
    res.json({ message: 'Post actualizado' });
}

// ═══════════════════════════════════════════════════════════════════
//  DELETE /posts/:id
// ═══════════════════════════════════════════════════════════════════      

export function deletePost(req, res) {
    const { id } = req.params;
    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    db.prepare('DELETE FROM posts WHERE id = ?').run(id);
    res.json({ message: 'Post eliminado' });
}