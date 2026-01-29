-- Table des mindmaps
CREATE TABLE IF NOT EXISTS mindmaps (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ajouter mindmap_id aux tables existantes
ALTER TABLE nodes ADD COLUMN IF NOT EXISTS mindmap_id INTEGER REFERENCES mindmaps(id) ON DELETE CASCADE;
ALTER TABLE links ADD COLUMN IF NOT EXISTS mindmap_id INTEGER REFERENCES mindmaps(id) ON DELETE CASCADE;

-- Créer une mindmap par défaut
INSERT INTO mindmaps (name, description) 
SELECT 'Ma première carte', 'Carte mentale par défaut'
WHERE NOT EXISTS (SELECT 1 FROM mindmaps WHERE id = 1);

-- Assigner les nodes/links existants à la mindmap par défaut
UPDATE nodes SET mindmap_id = 1 WHERE mindmap_id IS NULL;
UPDATE links SET mindmap_id = 1 WHERE mindmap_id IS NULL;

-- Index pour performance
CREATE INDEX IF NOT EXISTS idx_nodes_mindmap ON nodes(mindmap_id);
CREATE INDEX IF NOT EXISTS idx_links_mindmap ON links(mindmap_id);
