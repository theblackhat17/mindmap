# MindMap IT 🧠

Application de carte mentale interactive pour organiser vos concepts IT, cybersécurité, et méthodologies.

## 🚀 Fonctionnalités

- **Cartes multiples** : Créez plusieurs cartes mentales indépendantes
- **Concepts personnalisés** : Titre, description, catégorie, tags, couleur
- **Relations visuelles** : Liez vos concepts par drag & drop
- **IA auto-linking** : Suggestions intelligentes de relations (Claude API)
- **Recherche** : Trouvez rapidement vos concepts
- **Import/Export JSON** : Sauvegardez et partagez vos cartes
- **Partage read-only** : Liens de partage temporaires

## 📦 Installation
```bash
# Clone le projet
cd /opt/mindmap-it

# Lancer avec Docker Compose
docker compose up -d

# Accès
http://localhost:3005
# ou via Cloudflare Tunnel: https://mindmap.tbhone.uk
```

## 🔧 Configuration

### Clé API Anthropic (optionnel - pour l'IA)

Éditez `backend/.env` :
```bash
ANTHROPIC_API_KEY=sk-ant-votre_clé_ici
```

Obtenez une clé sur : https://console.anthropic.com/settings/keys

## 📄 Format JSON Import/Export

### Structure de base
```json
{
  "nodes": [
    {
      "id": 1,
      "title": "Reconnaissance",
      "description": "Phase de collecte d'informations",
      "category": "Red Team",
      "tags": ["pentest", "osint", "reconnaissance"],
      "color": "#EF4444",
      "position_x": 100,
      "position_y": 200
    },
    {
      "id": 2,
      "title": "Nmap",
      "description": "Scanner de ports réseau",
      "category": "Tools",
      "tags": ["scanner", "network"],
      "color": "#3B82F6",
      "position_x": 300,
      "position_y": 200
    }
  ],
  "links": [
    {
      "id": 1,
      "source_id": 1,
      "target_id": 2,
      "label": "utilise",
      "strength": 5
    }
  ]
}
```

### Champs obligatoires

**Pour un nœud (concept) :**
- `title` (string) : Titre du concept

**Champs optionnels :**
- `id` (number) : ID unique (auto-généré si absent)
- `description` (string) : Description détaillée
- `category` (string) : Catégorie (Red Team, Blue Team, DevOps, Network, Programming, Web Security, Cloud, Tools)
- `tags` (array) : Liste de tags
- `color` (string) : Code couleur hexadécimal (défaut: #3B82F6)
- `position_x`, `position_y` (number) : Position sur la carte (auto si absent)

**Pour un lien (relation) :**
- `source_id` (number) : ID du nœud source
- `target_id` (number) : ID du nœud cible
- `label` (string) : Description de la relation (défaut: "relation")
- `strength` (number 1-5) : Force de la relation (défaut: 3)

### Exemples de cartes prêtes à l'emploi

#### Pentest Methodology
```json
{
  "nodes": [
    {"title": "Reconnaissance", "category": "Red Team", "tags": ["osint"], "color": "#3B82F6"},
    {"title": "Scanning", "category": "Red Team", "tags": ["nmap"], "color": "#8B5CF6"},
    {"title": "Exploitation", "category": "Red Team", "tags": ["metasploit"], "color": "#EF4444"},
    {"title": "Post-Exploitation", "category": "Red Team", "tags": ["persistence"], "color": "#10B981"}
  ],
  "links": [
    {"source_id": 1, "target_id": 2, "label": "leads to", "strength": 5},
    {"source_id": 2, "target_id": 3, "label": "enables", "strength": 5},
    {"source_id": 3, "target_id": 4, "label": "triggers", "strength": 5}
  ]
}
```

#### DevOps Stack
```json
{
  "nodes": [
    {"title": "Docker", "category": "DevOps", "tags": ["container"], "color": "#2496ED"},
    {"title": "Kubernetes", "category": "DevOps", "tags": ["orchestration"], "color": "#326CE5"},
    {"title": "GitLab CI", "category": "DevOps", "tags": ["ci/cd"], "color": "#FC6D26"},
    {"title": "Prometheus", "category": "DevOps", "tags": ["monitoring"], "color": "#E6522C"}
  ],
  "links": [
    {"source_id": 1, "target_id": 2, "label": "managed by", "strength": 4},
    {"source_id": 3, "target_id": 1, "label": "builds", "strength": 5},
    {"source_id": 2, "target_id": 4, "label": "monitored by", "strength": 3}
  ]
}
```

## 🎨 Utilisation

### Créer une carte

1. Cliquez sur **"+"** à côté de "Mes Cartes"
2. Nommez votre carte
3. Commencez à ajouter des concepts

### Ajouter un concept

1. Cliquez sur **"Nouveau Concept"**
2. Remplissez les champs
3. Choisissez une couleur
4. Cliquez sur **"Créer le Concept"**

### Créer une relation

**Méthode 1 - Drag & Drop :**
- Glissez depuis un point de connexion (petit cercle) d'un nœud vers un autre

**Méthode 2 - Formulaire :**
- Cliquez sur **"Créer une Relation"**
- Sélectionnez source et cible
- Ajoutez un label (optionnel)

### IA Auto-linking

1. Créez au moins 2 concepts
2. Cliquez sur **"Suggérer Relations (IA)"**
3. Examinez les suggestions
4. Cliquez sur **"Appliquer"** pour celles qui vous conviennent

### Import/Export

**Exporter :**
- Cliquez sur **"Export"**
- Fichier JSON téléchargé automatiquement

**Importer :**
- Cliquez sur **"Import"**
- Sélectionnez un fichier JSON
- Les concepts et relations sont créés automatiquement

## 🛠 Stack Technique

- **Frontend** : React + Vite + TailwindCSS + React Flow
- **Backend** : Node.js + Express
- **Base de données** : PostgreSQL
- **IA** : Claude API (Anthropic)
- **Déploiement** : Docker + Cloudflare Tunnel

## 📝 Licence

MIT

## 🤝 Contribution

Pull requests bienvenues !

---

Créé avec ❤️ pour la communauté IT/cybersécurité
