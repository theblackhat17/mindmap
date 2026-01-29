import express from 'express';
import { pool } from '../server.js';

const router = express.Router();

// GET toutes les relations (filtrées par mindmap)
router.get('/', async (req, res) => {
  try {
    const { mindmap_id } = req.query;
    
    let query = 'SELECT * FROM links';
    const params = [];
    
    if (mindmap_id) {
      query += ' WHERE mindmap_id = $1';
      params.push(mindmap_id);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET relations d'un nœud
router.get('/node/:nodeId', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM links WHERE source_id = $1 OR target_id = $1',
      [req.params.nodeId]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST créer une relation (avec mindmap_id)
router.post('/', async (req, res) => {
  try {
    const { source_id, target_id, label, strength, ai_suggested, mindmap_id } = req.body;
    
    const result = await pool.query(
      `INSERT INTO links (source_id, target_id, label, strength, ai_suggested, mindmap_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [source_id, target_id, label, strength || 1, ai_suggested || false, mindmap_id || 1]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') { // Duplicate key
      res.status(409).json({ error: 'Link already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// DELETE supprimer une relation
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM links WHERE id = $1 RETURNING id', [req.params.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Link not found' });
    }
    
    res.json({ message: 'Link deleted', id: result.rows[0].id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
