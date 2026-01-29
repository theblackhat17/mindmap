import React, { useState } from 'react';
import { Folder, Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import { useStore } from '../services/store';
import { createMindmap, updateMindmap, deleteMindmap, getNodes, getLinks } from '../services/api';

export default function MindmapSelector() {
  const { 
    mindmaps, 
    currentMindmapId, 
    setCurrentMindmapId,
    setNodes,
    setLinks,
    addMindmap,
    updateMindmap: updateStoreMindmap,
    removeMindmap
  } = useStore();

  const [showNewForm, setShowNewForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newName, setNewName] = useState('');
  const [editName, setEditName] = useState('');
  const [switching, setSwitching] = useState(false);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    
    try {
      const response = await createMindmap({ 
        name: newName, 
        description: '' 
      });
      addMindmap(response.data);
      setShowNewForm(false);
      setNewName('');
      // Switcher vers la nouvelle mindmap
      await handleSwitch(response.data.id);
    } catch (error) {
      console.error('Error creating mindmap:', error);
      alert('Erreur lors de la création');
    }
  };

  const handleRename = async (id) => {
    if (!editName.trim()) return;
    
    try {
      const mindmap = mindmaps.find(m => m.id === id);
      await updateMindmap(id, { 
        name: editName, 
        description: mindmap.description 
      });
      updateStoreMindmap(id, { name: editName });
      setEditingId(null);
      setEditName('');
    } catch (error) {
      console.error('Error updating mindmap:', error);
      alert('Erreur lors de la modification');
    }
  };

  const handleDelete = async (id) => {
    if (mindmaps.length <= 1) {
      alert('Vous ne pouvez pas supprimer la dernière mindmap');
      return;
    }

    if (!confirm('Supprimer cette carte mentale ?')) return;
    
    try {
      await deleteMindmap(id);
      removeMindmap(id);
      
      // Si on supprime la mindmap active, switcher vers la première autre
      if (id === currentMindmapId) {
        const firstMindmap = mindmaps.find(m => m.id !== id);
        if (firstMindmap) {
          await handleSwitch(firstMindmap.id);
        }
      }
    } catch (error) {
      console.error('Error deleting mindmap:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const handleSwitch = async (id) => {
    if (id === currentMindmapId) return; // Déjà sur cette mindmap
    
    try {
      setSwitching(true);
      console.log('Switching to mindmap:', id);
      
      // Charger les données de la nouvelle mindmap
      const [nodesRes, linksRes] = await Promise.all([
        getNodes({ mindmap_id: id }),
        getLinks({ mindmap_id: id })
      ]);
      
      console.log('Loaded nodes:', nodesRes.data.length);
      console.log('Loaded links:', linksRes.data.length);
      
      // Mettre à jour le store
      setCurrentMindmapId(id);
      setNodes(nodesRes.data);
      setLinks(linksRes.data);
      
      setSwitching(false);
    } catch (error) {
      console.error('Error switching mindmap:', error);
      alert('Erreur lors du changement de carte');
      setSwitching(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-semibold text-gray-400 uppercase">Mes Cartes</h3>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="p-1 hover:bg-dark-hover rounded"
          title="Nouvelle carte"
          disabled={switching}
        >
          <Plus size={16} className="text-gray-400" />
        </button>
      </div>

      {switching && (
        <div className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400">
          ⏳ Changement de carte...
        </div>
      )}

      {/* Formulaire nouvelle mindmap */}
      {showNewForm && (
        <div className="p-2 bg-dark-bg rounded-lg space-y-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nom de la carte..."
            className="w-full px-2 py-1 bg-dark-card border border-dark-border rounded text-sm text-white focus:outline-none focus:border-blue-500"
            autoFocus
            onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
          />
          <div className="flex gap-1">
            <button
              onClick={handleCreate}
              disabled={!newName.trim()}
              className="flex-1 px-2 py-1 bg-blue-600 hover:bg-blue-700 rounded text-xs text-white disabled:opacity-50"
            >
              Créer
            </button>
            <button
              onClick={() => { setShowNewForm(false); setNewName(''); }}
              className="px-2 py-1 bg-dark-hover rounded text-xs text-white"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Liste des mindmaps */}
      <div className="space-y-1">
        {mindmaps.map((mindmap) => (
          <div
            key={mindmap.id}
            className={`
              group flex items-center justify-between px-2 py-2 rounded-lg transition-colors
              ${mindmap.id === currentMindmapId 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-dark-hover text-gray-300 cursor-pointer'
              }
              ${switching ? 'opacity-50 pointer-events-none' : ''}
            `}
          >
            {editingId === mindmap.id ? (
              <div className="flex-1 flex items-center gap-1">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 px-2 py-1 bg-dark-card border border-dark-border rounded text-sm text-white focus:outline-none"
                  autoFocus
                  onKeyPress={(e) => e.key === 'Enter' && handleRename(mindmap.id)}
                />
                <button
                  onClick={() => handleRename(mindmap.id)}
                  className="p-1 bg-green-600 hover:bg-green-700 rounded"
                >
                  <Check size={14} />
                </button>
                <button
                  onClick={() => { setEditingId(null); setEditName(''); }}
                  className="p-1 bg-red-600 hover:bg-red-700 rounded"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <>
                <div 
                  className="flex-1 flex items-center gap-2"
                  onClick={() => handleSwitch(mindmap.id)}
                >
                  <Folder size={16} />
                  <div className="flex-1">
                    <div className="text-sm font-medium truncate">{mindmap.name}</div>
                    <div className="text-xs opacity-70">
                      {mindmap.node_count || 0} concepts · {mindmap.link_count || 0} liens
                    </div>
                  </div>
                </div>

                {mindmap.id === currentMindmapId && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingId(mindmap.id);
                        setEditName(mindmap.name);
                      }}
                      className="p-1 hover:bg-white/20 rounded"
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(mindmap.id);
                      }}
                      className="p-1 hover:bg-red-500/20 rounded"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
