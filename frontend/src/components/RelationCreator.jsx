import React, { useState } from 'react';
import { Link as LinkIcon, X } from 'lucide-react';
import { useStore } from '../services/store';
import { createLink } from '../services/api';

export default function RelationCreator({ onClose }) {
  const { nodes, currentMindmapId, addLink } = useStore();
  const [sourceId, setSourceId] = useState('');
  const [targetId, setTargetId] = useState('');
  const [label, setLabel] = useState('');
  const [strength, setStrength] = useState(3);

  const handleCreate = async () => {
    if (!sourceId || !targetId) {
      alert('Sélectionnez deux concepts');
      return;
    }

    if (sourceId === targetId) {
      alert('Les deux concepts doivent être différents');
      return;
    }

    try {
      const response = await createLink({
        source_id: parseInt(sourceId),
        target_id: parseInt(targetId),
        label: label || 'relation',
        strength: parseInt(strength),
        mindmap_id: currentMindmapId
      });
      
      addLink(response.data);
      onClose();
    } catch (error) {
      if (error.response?.status === 409) {
        alert('Cette relation existe déjà');
      } else {
        alert('Erreur lors de la création de la relation');
      }
      console.error('Error creating link:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-dark-card border border-dark-border rounded-lg w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LinkIcon size={20} className="text-blue-400" />
            <h3 className="text-xl font-semibold text-white">Créer une Relation</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Concept source *</label>
            <select
              value={sourceId}
              onChange={(e) => setSourceId(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
            >
              <option value="">Sélectionnez...</option>
              {nodes.map(node => (
                <option key={node.id} value={node.id}>{node.title}</option>
              ))}
            </select>
          </div>

          <div className="text-center text-gray-400">↓</div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Concept cible *</label>
            <select
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
            >
              <option value="">Sélectionnez...</option>
              {nodes.map(node => (
                <option key={node.id} value={node.id}>{node.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Label (optionnel)</label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Ex: utilise, dépend de, précède..."
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Force de la relation: {strength}/5
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Faible</span>
              <span>Modéré</span>
              <span>Fort</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={handleCreate}
            disabled={!sourceId || !targetId}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors disabled:opacity-50 text-white"
          >
            Créer la Relation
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
