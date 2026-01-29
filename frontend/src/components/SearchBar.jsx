import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useStore } from '../services/store';

export default function SearchBar() {
  const { searchQuery, setSearchQuery, nodes } = useStore();
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!searchQuery) {
      setResults([]);
      setShowResults(false);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = nodes.filter(n =>
      n.title.toLowerCase().includes(query) ||
      n.description?.toLowerCase().includes(query) ||
      n.tags?.some(t => t.toLowerCase().includes(query)) ||
      n.category?.toLowerCase().includes(query)
    );
    
    setResults(filtered);
    setShowResults(true);
  }, [searchQuery, nodes]);

  const handleSelectNode = (node) => {
    // Scroll vers le nœud dans React Flow
    const element = document.querySelector(`[data-id="${node.id}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.classList.add('selected');
      setTimeout(() => element.classList.remove('selected'), 2000);
    }
    setShowResults(false);
  };

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Rechercher un concept, tag, catégorie..."
        className="
          w-full pl-10 pr-10 py-2.5 
          bg-dark-card border border-dark-border rounded-lg
          text-gray-100 placeholder-gray-500
          focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          transition-all
        "
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
        >
          <X size={18} />
        </button>
      )}

      {/* Résultats de recherche */}
      {showResults && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-dark-card border border-dark-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          <div className="p-2 text-xs text-gray-400 border-b border-dark-border">
            {results.length} résultat{results.length > 1 ? 's' : ''}
          </div>
          {results.map(node => (
            <button
              key={node.id}
              onClick={() => handleSelectNode(node)}
              className="w-full p-3 hover:bg-dark-hover transition-colors text-left border-b border-dark-border last:border-0"
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                  style={{ backgroundColor: node.color || '#3B82F6' }}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-white text-sm truncate">{node.title}</div>
                  {node.description && (
                    <div className="text-xs text-gray-400 mt-1 line-clamp-2">{node.description}</div>
                  )}
                  <div className="flex gap-2 mt-1">
                    {node.category && (
                      <span className="text-xs bg-dark-bg px-2 py-0.5 rounded text-gray-400">
                        {node.category}
                      </span>
                    )}
                    {node.tags?.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {showResults && results.length === 0 && searchQuery && (
        <div className="absolute top-full mt-2 w-full bg-dark-card border border-dark-border rounded-lg shadow-lg z-50 p-4 text-center text-gray-400 text-sm">
          Aucun résultat pour "{searchQuery}"
        </div>
      )}
    </div>
  );
}
