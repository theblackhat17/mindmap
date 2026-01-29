import express from 'express';
import { pool } from '../server.js';
import { suggestLinks, analyzeNode } from '../services/aiService.js';

const router = express.Router();

// POST suggérer des relations pour tous les nœuds
router.post('/suggest-links', async (req, res) => {
  try {
    // Récupérer tous les nœuds
    const nodesResult = await pool.query('SELECT * FROM nodes');
    const nodes = nodesResult.rows;

    if (nodes.length < 2) {
      return res.json({ message: 'Need at least 2 nodes', suggestions: [] });
    }

    // Appeler l'IA
    const suggestions = await suggestLinks(nodes);

    // Filtrer les suggestions qui existent déjà
    const existingLinksResult = await pool.query(
      'SELECT source_id, target_id FROM links'
    );
    const existingLinks = new Set(
      existingLinksResult.rows.map(l => `${l.source_id}-${l.target_id}`)
    );

    const newSuggestions = suggestions.filter(s => 
      !existingLinks.has(`${s.source_id}-${s.target_id}`) &&
      !existingLinks.has(`${s.target_id}-${s.source_id}`)
    );

    res.json({
      total_suggestions: newSuggestions.length,
      suggestions: newSuggestions
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST appliquer une suggestion de lien
router.post('/apply-suggestion', async (req, res) => {
  try {
    const { source_id, target_id, label, strength } = req.body;
    
    const result = await pool.query(
      `INSERT INTO links (source_id, target_id, label, strength, ai_suggested)
       VALUES ($1, $2, $3, $4, true)
       RETURNING *`,
      [source_id, target_id, label, strength]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST analyser un nœud
router.post('/analyze-node', async (req, res) => {
  try {
    const { title, description } = req.body;
    
    const analysis = await analyzeNode(title, description);
    
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
