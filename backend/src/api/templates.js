import express from 'express';
import { pool } from '../server.js';
import { loadTemplate, listTemplates } from '../services/templateService.js';

const router = express.Router();

// GET liste des templates
router.get('/', (req, res) => {
  const templates = listTemplates();
  res.json(templates);
});

// POST charger un template
router.post('/load/:templateId', async (req, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    const template = await loadTemplate(req.params.templateId);
    
    // Créer les nœuds
    const nodeMap = new Map();
    for (const nodeData of template.nodes) {
      const result = await client.query(
        `INSERT INTO nodes (title, description, category, tags, color, position_x, position_y)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [
          nodeData.title,
          nodeData.description,
          nodeData.category,
          nodeData.tags,
          nodeData.color,
          nodeData.position_x,
          nodeData.position_y
        ]
      );
      nodeMap.set(nodeData.title, result.rows[0].id);
    }
    
    // Créer les liens
    const createdLinks = [];
    for (const linkData of template.links) {
      const sourceId = nodeMap.get(linkData.source_title);
      const targetId = nodeMap.get(linkData.target_title);
      
      if (sourceId && targetId) {
        const result = await client.query(
          `INSERT INTO links (source_id, target_id, label, strength)
           VALUES ($1, $2, $3, $4)
           RETURNING *`,
          [sourceId, targetId, linkData.label, linkData.strength || 3]
        );
        createdLinks.push(result.rows[0]);
      }
    }
    
    await client.query('COMMIT');
    
    res.json({
      message: 'Template loaded successfully',
      nodes_created: nodeMap.size,
      links_created: createdLinks.length
    });
    
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

export default router;
