import express from 'express';
import { pool } from '../server.js';

const router = express.Router();

// GET tous les nœuds (filtrés par mindmap)
router.get('/', async (req, res) => {
  try {
    const { category, tags, mindmap_id } = req.query;
    let query = 'SELECT * FROM nodes';
    const params = [];
    const conditions = [];

    if (mindmap_id) {
      conditions.push(`mindmap_id = $${params.length + 1}`);
      params.push(mindmap_id);
    }

    if (category) {
      conditions.push(`category = $${params.length + 1}`);
      params.push(category);
    }

    if (tags) {
      conditions.push(`tags && $${params.length + 1}`);
      params.push(tags.split(','));
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET un nœud par ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM nodes WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Node not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST créer un nœud (avec mindmap_id)
router.post('/', async (req, res) => {
  try {
    const { title, description, category, tags, color, position_x, position_y, mindmap_id } = req.body;
    
    const result = await pool.query(
      `INSERT INTO nodes (title, description, category, tags, color, position_x, position_y, mindmap_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [title, description, category, tags || [], color || '#3B82F6', position_x || 0, position_y || 0, mindmap_id || 1]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT mettre à jour un nœud
router.put('/:id', async (req, res) => {
  try {
    const { title, description, category, tags, color, position_x, position_y } = req.body;
    
    const result = await pool.query(
      `UPDATE nodes 
       SET title = $1, description = $2, category = $3, tags = $4, 
           color = $5, position_x = $6, position_y = $7, updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [title, description, category, tags, color, position_x, position_y, req.params.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Node not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE supprimer un nœud
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM nodes WHERE id = $1 RETURNING id', [req.params.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Node not found' });
    }
    
    res.json({ message: 'Node deleted', id: result.rows[0].id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST recherche
router.post('/search', async (req, res) => {
  try {
    const { query, mindmap_id } = req.body;
    
    let sqlQuery = `SELECT * FROM nodes 
       WHERE (title ILIKE $1 OR description ILIKE $1 OR $2 = ANY(tags))`;
    
    const params = [`%${query}%`, query];
    
    if (mindmap_id) {
      sqlQuery += ` AND mindmap_id = $3`;
      params.push(mindmap_id);
    }
    
    sqlQuery += ` ORDER BY 
         CASE 
           WHEN title ILIKE $1 THEN 1
           WHEN description ILIKE $1 THEN 2
           ELSE 3
         END`;
    
    const result = await pool.query(sqlQuery, params);
    
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
