import express from 'express';
import { pool } from '../server.js';

const router = express.Router();

// GET toutes les mindmaps
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT m.*, 
              COUNT(DISTINCT n.id) as node_count,
              COUNT(DISTINCT l.id) as link_count
       FROM mindmaps m
       LEFT JOIN nodes n ON n.mindmap_id = m.id
       LEFT JOIN links l ON l.mindmap_id = m.id
       GROUP BY m.id
       ORDER BY m.updated_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET une mindmap
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM mindmaps WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Mindmap not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST créer une mindmap
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    const result = await pool.query(
      'INSERT INTO mindmaps (name, description) VALUES ($1, $2) RETURNING *',
      [name, description || '']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT mettre à jour une mindmap
router.put('/:id', async (req, res) => {
  try {
    const { name, description } = req.body;
    const result = await pool.query(
      `UPDATE mindmaps 
       SET name = $1, description = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [name, description, req.params.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Mindmap not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE supprimer une mindmap
router.delete('/:id', async (req, res) => {
  try {
    // Vérifier qu'il reste au moins une mindmap
    const countResult = await pool.query('SELECT COUNT(*) FROM mindmaps');
    if (parseInt(countResult.rows[0].count) <= 1) {
      return res.status(400).json({ error: 'Cannot delete the last mindmap' });
    }

    const result = await pool.query('DELETE FROM mindmaps WHERE id = $1 RETURNING id', [req.params.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Mindmap not found' });
    }
    res.json({ message: 'Mindmap deleted', id: result.rows[0].id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
