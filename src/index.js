import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import users from './routes/users.js';
import posts from './routes/posts.js';
import login from './routes/login.js';

const PORT = process.env.PORT;

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.get('/', (req, res) => {
  res.send('Api funcionando.');
});

app.use('/users', users);
app.use('/posts', posts);
app.use('/login', login);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});