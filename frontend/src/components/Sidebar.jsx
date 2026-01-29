import React, { useState, useEffect, useRef } from 'react';
import { Plus, Download, Share2, Upload, ChevronLeft, ChevronRight, Link as LinkIcon } from 'lucide-react';
import { useStore } from '../services/store';
import MindmapSelector from './MindmapSelector';
import RelationCreator from './RelationCreator';
import { 
  getMindmaps,
  createNode, 
  createLink,
  createShare
} from '../services/api';

export default function Sidebar() {
  const { 
    sidebarOpen, 
    toggleSidebar, 
    nodes, 
    links,
    currentMindmapId,
    setMindmaps,
    addNode,
    addLink
  } = useStore();

  const [showNodeForm, setShowNodeForm] = useState(false);
  const [showRelationForm, setShowRelationForm] = useState(false);
  const fileInputRef = useRef(null);

  const [newNode, setNewNode] = useState({
    title: '',
    description: '',
    category: 'Red Team',
    tags: '',
    color: '#3B82F6'
  });

  useEffect(() => {
    loadMindmaps();
  }, []);

  const loadMindmaps = async () => {
    try {
      const response = await getMindmaps();
      setMindmaps(response.data);
    } catch (error) {
      console.error('Error loading mindmaps:', error);
    }
  };

  const handleCreateNode = async () => {
    try {
      const tagsArray = newNode.tags.split(',').map(t => t.trim()).filter(Boolean);
      const response = await createNode({
        ...newNode,
        tags: tagsArray,
        position_x: Math.random() * 500,
        position_y: Math.random() * 500,
        mindmap_id: currentMindmapId
      });
      
      addNode(response.data);
      setShowNodeForm(false);
      setNewNode({ 
        title: '', 
        description: '', 
        category: 'Red Team', 
        tags: '', 
        color: '#3B82F6' 
      });
    } catch (error) {
      console.error('Error creating node:', error);
      alert('Erreur lors de la création du nœud');
    }
  };

  const handleExport = () => {
    const data = { 
      nodes, 
      links,
      metadata: {
        mindmap_id: currentMindmapId,
        exported_at: new Date().toISOString(),
        version: '1.0'
      }
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindmap-${currentMindmapId}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      if (!data.nodes || !Array.isArray(data.nodes)) {
        alert('Format JSON invalide. Le fichier doit contenir un array "nodes".');
        return;
      }

      const nodeMapping = new Map();
      const createdNodes = [];
      
      for (const node of data.nodes) {
        const response = await createNode({
          title: node.title,
          description: node.description || '',
          category: node.category || 'Red Team',
          tags: node.tags || [],
          color: node.color || '#3B82F6',
          position_x: node.position_x !== undefined ? node.position_x : Math.random() * 500,
          position_y: node.position_y !== undefined ? node.position_y : Math.random() * 500,
          mindmap_id: currentMindmapId
        });
        
        if (node.id !== undefined) {
          nodeMapping.set(node.id, response.data.id);
        }
        
        createdNodes.push(response.data);
        addNode(response.data);
      }

      let linksCreated = 0;
      if (data.links && Array.isArray(data.links)) {
        for (const link of data.links) {
          const sourceId = nodeMapping.has(link.source_id) 
            ? nodeMapping.get(link.source_id) 
            : link.source_id;
          const targetId = nodeMapping.has(link.target_id) 
            ? nodeMapping.get(link.target_id) 
            : link.target_id;
          
          if (sourceId && targetId) {
            try {
              const response = await createLink({
                source_id: sourceId,
                target_id: targetId,
                label: link.label || 'relation',
                strength: link.strength || 3,
                mindmap_id: currentMindmapId
              });
              addLink(response.data);
              linksCreated++;
            } catch (linkError) {
              console.error('Error creating link:', linkError);
            }
          }
        }
      }

      alert(`✅ Import réussi !\n${createdNodes.length} concepts\n${linksCreated} relations`);
      
    } catch (error) {
      console.error('Error importing:', error);
      alert('❌ Erreur lors de l\'import. Vérifiez le format du fichier JSON.');
    }
    
    event.target.value = '';
  };

  const handleShare = async () => {
    try {
      const nodeIds = nodes.map(n => n.id);
      const response = await createShare({ 
        node_ids: nodeIds, 
        expires_in_days: 30 
      });
      prompt('Lien de partage (Ctrl+C pour copier):', response.data.share_url);
    } catch (error) {
      console.error('Error creating share:', error);
      alert('Erreur lors de la création du partage');
    }
  };

  if (!sidebarOpen) {
    return (
      <button
        onClick={toggleSidebar}
        className="fixed left-4 top-4 z-50 p-2 bg-dark-card border border-dark-border rounded-lg hover:bg-dark-hover"
      >
        <ChevronRight size={20} className="text-white" />
      </button>
    );
  }

  return (
    <>
      <div className="fixed left-0 top-0 h-full w-80 bg-dark-card border-r border-dark-border z-40 overflow-y-auto">
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">MindMap IT</h2>
            <button onClick={toggleSidebar} className="p-2 hover:bg-dark-hover rounded-lg">
              <ChevronLeft size={20} className="text-white" />
            </button>
          </div>

          <MindmapSelector />
          <div className="border-t border-dark-border"></div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-blue-500">{nodes.length}</div>
              <div className="text-xs text-gray-400">Concepts</div>
            </div>
            <div className="p-3 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-purple-500">{links.length}</div>
              <div className="text-xs text-gray-400">Relations</div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setShowNodeForm(!showNodeForm)}
              className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-white"
            >
              <Plus size={18} />
              {showNodeForm ? 'Annuler' : 'Nouveau Concept'}
            </button>

            <button
              onClick={() => setShowRelationForm(true)}
              disabled={nodes.length < 2}
              className="w-full flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-white"
            >
              <LinkIcon size={18} />
              Créer une Relation
            </button>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-1 px-2 py-2 bg-dark-bg hover:bg-dark-hover border border-dark-border rounded-lg transition-colors text-white"
                title="Importer JSON"
              >
                <Upload size={16} />
                <span className="text-xs">Import</span>
              </button>
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-1 px-2 py-2 bg-dark-bg hover:bg-dark-hover border border-dark-border rounded-lg transition-colors text-white"
                title="Exporter JSON"
              >
                <Download size={16} />
                <span className="text-xs">Export</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-1 px-2 py-2 bg-dark-bg hover:bg-dark-hover border border-dark-border rounded-lg transition-colors text-white"
                title="Partager"
              >
                <Share2 size={16} />
                <span className="text-xs">Share</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </div>

          {showNodeForm && (
            <div className="p-4 bg-dark-bg rounded-lg space-y-3 border border-blue-500/20">
              <h3 className="font-semibold text-white">Créer un Concept</h3>
              
              <input
                type="text"
                placeholder="Titre du concept *"
                value={newNode.title}
                onChange={(e) => setNewNode({ ...newNode, title: e.target.value })}
                className="w-full px-3 py-2 bg-dark-card border border-dark-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              
              <textarea
                placeholder="Description (optionnel)"
                value={newNode.description}
                onChange={(e) => setNewNode({ ...newNode, description: e.target.value })}
                className="w-full px-3 py-2 bg-dark-card border border-dark-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
                rows={3}
              />
              
              <select
                value={newNode.category}
                onChange={(e) => setNewNode({ ...newNode, category: e.target.value })}
                className="w-full px-3 py-2 bg-dark-card border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
              >
                <option>Red Team</option>
                <option>Blue Team</option>
                <option>DevOps</option>
                <option>Network</option>
                <option>Programming</option>
                <option>Web Security</option>
                <option>Cloud</option>
                <option>Tools</option>
              </select>
              
              <input
                type="text"
                placeholder="Tags (séparés par virgules)"
                value={newNode.tags}
                onChange={(e) => setNewNode({ ...newNode, tags: e.target.value })}
                className="w-full px-3 py-2 bg-dark-card border border-dark-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-400">Couleur:</label>
                <input
                  type="color"
                  value={newNode.color}
                  onChange={(e) => setNewNode({ ...newNode, color: e.target.value })}
                  className="h-10 w-full bg-dark-card border border-dark-border rounded cursor-pointer"
                />
              </div>

              <button
                onClick={handleCreateNode}
                disabled={!newNode.title}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium"
              >
                Créer le Concept
              </button>
            </div>
          )}

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-gray-300 space-y-1">
            <div className="font-semibold text-blue-400 mb-2">💡 Import/Export JSON</div>
            <div>• <strong>Export</strong>: Sauvegarder votre carte en JSON</div>
            <div>• <strong>Import</strong>: Charger un fichier JSON</div>
          </div>
        </div>
      </div>

      {showRelationForm && (
        <RelationCreator onClose={() => setShowRelationForm(false)} />
      )}
    </>
  );
}
