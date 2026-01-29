import express from 'express';
import { pool } from '../server.js';
import { randomBytes } from 'crypto';

const router = express.Router();

// POST créer un partage
router.post('/', async (req, res) => {
  try {
    const { node_ids, expires_in_days } = req.body;
    
    const token = randomBytes(32).toString('hex');
    
    let expiresAt = null;
    if (expires_in_days) {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + expires_in_days);
    }
    
    const result = await pool.query(
      `INSERT INTO shares (share_token, node_ids, expires_at)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [token, node_ids, expiresAt]
    );
    
    res.status(201).json({
      share_token: token,
      share_url: `${process.env.FRONTEND_URL}/share/${token}`,
      expires_at: expiresAt
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET voir un partage
router.get('/:token', async (req, res) => {
  try {
    const shareResult = await pool.query(
      'SELECT * FROM shares WHERE share_token = $1',
      [req.params.token]
    );
    
    if (shareResult.rows.length === 0) {
      return res.status(404).json({ error: 'Share not found' });
    }
    
    const share = shareResult.rows[0];
    
    // Vérifier expiration
    if (share.expires_at && new Date(share.expires_at) < new Date()) {
      return res.status(410).json({ error: 'Share expired' });
    }
    
    // Récupérer les nœuds partagés
    const nodesResult = await pool.query(
      'SELECT * FROM nodes WHERE id = ANY($1)',
      [share.node_ids]
    );
    
    // Récupérer les liens entre ces nœuds
    const linksResult = await pool.query(
      'SELECT * FROM links WHERE source_id = ANY($1) AND target_id = ANY($1)',
      [share.node_ids]
    );
    
    res.json({
      nodes: nodesResult.rows,
      links: linksResult.rows,
      share_info: {
        created_at: share.created_at,
        expires_at: share.expires_at
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE supprimer un partage
router.delete('/:token', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM shares WHERE share_token = $1 RETURNING share_token',
      [req.params.token]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Share not found' });
    }
    
    res.json({ message: 'Share deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
