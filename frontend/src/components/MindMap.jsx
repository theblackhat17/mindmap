import React, { useEffect, useCallback, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType
} from 'react-flow-renderer';
import { X, Edit2, Trash2, Link as LinkIcon } from 'lucide-react';
import { useStore } from '../services/store';
import { 
  getNodes, 
  getLinks, 
  updateNode, 
  deleteNode, 
  createLink,
  deleteLink 
} from '../services/api';

export default function MindMap() {
  const { 
    nodes: storeNodes, 
    links: storeLinks, 
    setNodes: setStoreNodes, 
    setLinks: setStoreLinks,
    removeNode,
    removeLink,
    updateNode: updateStoreNode,
    addLink,
    sidebarOpen,
    currentMindmapId,
    mindmaps
  } = useStore();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);
  const [loading, setLoading] = useState(true);

  // Charger les données quand la mindmap change
  useEffect(() => {
    loadData();
  }, [currentMindmapId]);

  const loadData = async () => {
    try {
      setLoading(true);
      console.log('Loading data for mindmap:', currentMindmapId);
      
      const [nodesRes, linksRes] = await Promise.all([
        getNodes({ mindmap_id: currentMindmapId }),
        getLinks({ mindmap_id: currentMindmapId })
      ]);
      
      console.log('Loaded nodes:', nodesRes.data.length);
      console.log('Loaded links:', linksRes.data.length);
      
      setStoreNodes(nodesRes.data);
      setStoreLinks(linksRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Convertir nœuds avec interactions
  useEffect(() => {
    const flowNodes = storeNodes.map(node => ({
      id: String(node.id),
      type: 'default',
      position: { x: node.position_x || 0, y: node.position_y || 0 },
      data: { 
        label: (
          <div 
            className="p-3 cursor-pointer group relative"
            onClick={() => setSelectedNode(node)}
          >
            <div className="font-semibold text-sm mb-1">{node.title}</div>
            {node.category && (
              <div className="text-xs opacity-80">{node.category}</div>
            )}
            {node.tags && node.tags.length > 0 && (
              <div className="text-xs opacity-60 mt-1">
                {node.tags.slice(0, 2).join(', ')}
              </div>
            )}
            
            <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNode(node);
                }}
                className="p-1 bg-white/20 rounded hover:bg-white/30"
              >
                <Edit2 size={12} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteNode(node.id);
                }}
                className="p-1 bg-red-500/20 rounded hover:bg-red-500/40"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        )
      },
      style: {
        background: node.color || '#3B82F6',
        color: 'white',
        border: '2px solid rgba(255,255,255,0.2)',
        borderRadius: '8px',
        minWidth: '180px',
        cursor: 'grab'
      }
    }));
    
    setNodes(flowNodes);
  }, [storeNodes]);

  // Convertir liens avec interactions
  useEffect(() => {
    const flowEdges = storeLinks.map(link => ({
      id: String(link.id),
      source: String(link.source_id),
      target: String(link.target_id),
      label: link.label,
      animated: link.ai_suggested,
      style: { 
        stroke: link.ai_suggested ? '#A855F7' : '#6B7280',
        strokeWidth: link.strength || 2,
        cursor: 'pointer'
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: link.ai_suggested ? '#A855F7' : '#6B7280'
      }
    }));
    
    setEdges(flowEdges);
  }, [storeLinks]);

  // Sauvegarder position quand on déplace un nœud
  const handleNodeDragStop = useCallback(async (event, node) => {
    try {
      const nodeId = parseInt(node.id);
      const storeNode = storeNodes.find(n => n.id === nodeId);
      
      await updateNode(nodeId, {
        ...storeNode,
        position_x: node.position.x,
        position_y: node.position.y
      });
      
      updateStoreNode(nodeId, {
        position_x: node.position.x,
        position_y: node.position.y
      });
    } catch (error) {
      console.error('Error updating node position:', error);
    }
  }, [storeNodes]);

  // Créer un lien entre deux nœuds
  const onConnect = useCallback(async (params) => {
    try {
      console.log('Creating link:', params);
      const response = await createLink({
        source_id: parseInt(params.source),
        target_id: parseInt(params.target),
        label: 'relation',
        strength: 3,
        mindmap_id: currentMindmapId
      });
      
      console.log('Link created:', response.data);
      addLink(response.data);
      alert('Lien créé !');
    } catch (error) {
      console.error('Error creating link:', error);
      if (error.response?.status === 409) {
        alert('Ce lien existe déjà');
      } else {
        alert('Erreur lors de la création du lien');
      }
    }
  }, [currentMindmapId]);

  // Clic sur un lien
  const onEdgeClick = (event, edge) => {
    const link = storeLinks.find(l => String(l.id) === edge.id);
    setSelectedEdge(link);
  };

  const handleDeleteNode = async (nodeId) => {
    if (confirm('Supprimer ce concept et toutes ses relations ?')) {
      try {
        await deleteNode(nodeId);
        removeNode(nodeId);
        setSelectedNode(null);
      } catch (error) {
        console.error('Error deleting node:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleDeleteEdge = async (linkId) => {
    if (confirm('Supprimer cette relation ?')) {
      try {
        await deleteLink(linkId);
        removeLink(linkId);
        setSelectedEdge(null);
      } catch (error) {
        console.error('Error deleting link:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  if (loading) {
    return (
      <div 
        className="h-screen flex items-center justify-center transition-all duration-300 bg-dark-bg"
        style={{ marginLeft: sidebarOpen ? '320px' : '0' }}
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-white mb-2">Chargement...</div>
          <div className="text-gray-400">Mindmap #{currentMindmapId}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div 
        className="h-screen transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? '320px' : '0' }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeDragStop={handleNodeDragStop}
          onEdgeClick={onEdgeClick}
          fitView
          attributionPosition="bottom-left"
          className="bg-dark-bg"
        >
          <Background 
            color="#262626" 
            gap={16} 
            size={1}
          />
          <Controls className="bg-dark-card border-dark-border" />
          <MiniMap
            nodeColor={(node) => {
              const storeNode = storeNodes.find(n => n.id === parseInt(node.id));
              return storeNode?.color || '#3B82F6';
            }}
            className="bg-dark-card border border-dark-border"
            maskColor="rgba(0, 0, 0, 0.6)"
          />
        </ReactFlow>

        {/* Indicateur de la mindmap active */}
        <div className="absolute top-20 left-4 bg-dark-card border border-dark-border rounded-lg px-3 py-2 text-sm text-white z-10">
          📍 {mindmaps.find(m => m.id === currentMindmapId)?.name || `Mindmap #${currentMindmapId}`} · {storeNodes.length} concepts
        </div>

        {/* Aide pour créer des liens */}
        {storeNodes.length > 1 && (
          <div className="absolute bottom-20 left-4 bg-dark-card border border-dark-border rounded-lg p-3 text-sm text-gray-300 max-w-xs z-10">
            <div className="flex items-center gap-2 mb-2">
              <LinkIcon size={16} className="text-blue-400" />
              <span className="font-semibold">Créer une relation</span>
            </div>
            <p className="text-xs">
              Glissez depuis un point de connexion d'un nœud vers un autre nœud
            </p>
          </div>
        )}
      </div>

      {/* Panneau d'édition de nœud */}
      {selectedNode && (
        <NodeEditPanel
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
          onSave={async (updates) => {
            try {
              await updateNode(selectedNode.id, updates);
              updateStoreNode(selectedNode.id, updates);
              setSelectedNode(null);
            } catch (error) {
              console.error('Error updating node:', error);
              alert('Erreur lors de la mise à jour');
            }
          }}
          onDelete={() => handleDeleteNode(selectedNode.id)}
        />
      )}

      {/* Panneau d'édition de lien */}
      {selectedEdge && (
        <EdgeEditPanel
          edge={selectedEdge}
          sourceNode={storeNodes.find(n => n.id === selectedEdge.source_id)}
          targetNode={storeNodes.find(n => n.id === selectedEdge.target_id)}
          onClose={() => setSelectedEdge(null)}
          onDelete={() => handleDeleteEdge(selectedEdge.id)}
        />
      )}
    </>
  );
}

// Panneau d'édition de nœud (identique)
function NodeEditPanel({ node, onClose, onSave, onDelete }) {
  const [formData, setFormData] = useState({
    title: node.title,
    description: node.description || '',
    category: node.category || 'Red Team',
    tags: node.tags?.join(', ') || '',
    color: node.color || '#3B82F6'
  });

  const handleSave = () => {
    const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(Boolean);
    onSave({
      ...formData,
      tags: tagsArray
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-dark-card border border-dark-border rounded-lg w-full max-w-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">Modifier le Concept</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Titre *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500 resize-none"
              rows={4}
              placeholder="Décrivez ce concept..."
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Catégorie</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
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
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Tags (séparés par virgules)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
              placeholder="pentest, reconnaissance, nmap"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Couleur</label>
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full h-10 bg-dark-bg border border-dark-border rounded cursor-pointer"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={handleSave}
            disabled={!formData.title}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors disabled:opacity-50 text-white"
          >
            Sauvegarder
          </button>
          <button
            onClick={onDelete}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition-colors text-white"
          >
            Supprimer
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-dark-hover rounded transition-colors text-white"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

// Panneau d'édition de lien
function EdgeEditPanel({ edge, sourceNode, targetNode, onClose, onDelete }) {
  return (
    <div className="fixed bottom-4 right-4 bg-dark-card border border-dark-border rounded-lg p-4 shadow-lg z-50 w-80">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-white">Relation</h4>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X size={16} />
        </button>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-blue-400">{sourceNode?.title}</span>
          <span className="text-gray-500">→</span>
          <span className="text-purple-400">{targetNode?.title}</span>
        </div>
        
        {edge.label && (
          <div className="text-gray-400">
            <span className="text-gray-500">Label:</span> {edge.label}
          </div>
        )}
        
        {edge.ai_suggested && (
          <div className="text-purple-400 text-xs">✨ Suggéré par IA</div>
        )}
      </div>

      <button
        onClick={onDelete}
        className="w-full mt-4 px-3 py-2 bg-red-600 hover:bg-red-700 rounded text-white text-sm transition-colors"
      >
        Supprimer la relation
      </button>
    </div>
  );
}
