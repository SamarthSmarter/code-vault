import express from 'express'; import cors from 'cors'; import db from './db.js'; const app = express(); app.use(cors()); app.get('/api/snippets', (req, res) => res.json(db.prepare('SELECT * FROM snippets').all())); app.listen(3001, () => console.log('CodeVault API on 3001'));

// Validate payload

// CORS middleware
