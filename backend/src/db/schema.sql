-- Nœuds (concepts IT)
CREATE TABLE IF NOT EXISTS nodes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100), -- Red Team, Blue Team, DevOps, etc.
    tags TEXT[], -- Array de tags
    color VARCHAR(7) DEFAULT '#3B82F6',
    position_x FLOAT DEFAULT 0,
    position_y FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Relations entre nœuds
CREATE TABLE IF NOT EXISTS links (
    id SERIAL PRIMARY KEY,
    source_id INTEGER REFERENCES nodes(id) ON DELETE CASCADE,
    target_id INTEGER REFERENCES nodes(id) ON DELETE CASCADE,
    label VARCHAR(200), -- Type de relation
    strength INTEGER DEFAULT 1, -- Force de la relation (1-5)
    ai_suggested BOOLEAN DEFAULT FALSE, -- Suggéré par IA
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(source_id, target_id)
);

-- Partages read-only
CREATE TABLE IF NOT EXISTS shares (
    id SERIAL PRIMARY KEY,
    share_token VARCHAR(64) UNIQUE NOT NULL,
    node_ids INTEGER[], -- Nœuds partagés
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Templates pré-remplis
CREATE TABLE IF NOT EXISTS templates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    data JSONB NOT NULL, -- Structure complète du template
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour performance
CREATE INDEX idx_nodes_category ON nodes(category);
CREATE INDEX idx_nodes_tags ON nodes USING GIN(tags);
CREATE INDEX idx_links_source ON links(source_id);
CREATE INDEX idx_links_target ON links(target_id);
CREATE INDEX idx_shares_token ON shares(share_token);
