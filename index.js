import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

import pool from './config/db.js';
import menuRoutes from './routes/menu.routes.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import galleryRoutes from './routes/gallery.routes.js';
import comboRoutes from './routes/combos.routes.js';
import offerRoutes from './routes/offers.routes.js';
import blogRoutes from './routes/blog.routes.js';
import contactRoutes from './routes/contact.routes.js';
import adminAuthRoutes from './routes/adminAuthRoutes.js';
import adminProtectedRoutes from './routes/adminProtectedRoutes.js';

const app = express();

const PORT = process.env.PORT || 3000;


if (process.env.NODE_ENV === 'production') {
  app.use(
    cors({
      origin: [
        'https://cluxifriedchicken.com',
        'https://www.cluxifriedchicken.com',
        'https://api.cluxifriedchicken.com'
      ],
      credentials: true
    })
  );
} else {
  app.use(cors());
}

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// test route
app.get('/', (req, res) => {
  res.send('Cluxi backend running');
});

app.get('/db-test', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ success: true, message: 'Database connected' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


app.use('/api/menu', menuRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/combos', comboRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminAuthRoutes);
app.use('/api/admin', adminProtectedRoutes);



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
