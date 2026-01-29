import express from 'express';
import cors from 'cors';
import pg from 'pg';
import dotenv from 'dotenv';
import nodesRouter from './api/nodes.js';
import linksRouter from './api/links.js';
import aiRouter from './api/ai.js';
import templatesRouter from './api/templates.js';
import shareRouter from './api/share.js';
import mindmapsRouter from './api/mindmaps.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3100;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
export const pool = new pg.Pool({
  host: process.env.DB_HOST || 'postgres',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'mindmap',
  user: process.env.DB_USER || 'mindmap',
  password: process.env.DB_PASSWORD || 'mindmap_password'
});

// Test DB connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed:', err);
  } else {
    console.log('✅ Database connected:', res.rows[0].now);
  }
});

// Routes
app.use('/api/mindmaps', mindmapsRouter);
app.use('/api/nodes', nodesRouter);
app.use('/api/links', linksRouter);
app.use('/api/ai', aiRouter);
app.use('/api/templates', templatesRouter);
app.use('/api/share', shareRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
