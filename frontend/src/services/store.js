import { create } from 'zustand';

export const useStore = create((set, get) => ({
  mindmaps: [],
  currentMindmapId: null, // Sera défini au chargement
  
  nodes: [],
  links: [],
  selectedNode: null,
  selectedLink: null,

  sidebarOpen: true,
  searchQuery: '',
  filterCategory: null,
  darkMode: true,
  
  aiSuggestions: [],
  loadingSuggestions: false,

  setMindmaps: (mindmaps) => {
    const currentId = get().currentMindmapId;
    set({ 
      mindmaps,
      // Si pas de mindmap sélectionnée, prendre la première
      currentMindmapId: currentId || (mindmaps.length > 0 ? mindmaps[0].id : null)
    });
  },
  
  setCurrentMindmapId: (id) => set({ currentMindmapId: id }),
  
  addMindmap: (mindmap) => set((state) => ({
    mindmaps: [...state.mindmaps, mindmap]
  })),
  
  updateMindmap: (id, updates) => set((state) => ({
    mindmaps: state.mindmaps.map(m => m.id === id ? { ...m, ...updates } : m)
  })),
  
  removeMindmap: (id) => set((state) => ({
    mindmaps: state.mindmaps.filter(m => m.id !== id)
  })),

  setNodes: (nodes) => set({ nodes }),
  setLinks: (links) => set({ links }),
  
  addNode: (node) => set((state) => ({
    nodes: [...state.nodes, node]
  })),
  
  updateNode: (id, updates) => set((state) => ({
    nodes: state.nodes.map(n => n.id === id ? { ...n, ...updates } : n)
  })),
  
  removeNode: (id) => set((state) => ({
    nodes: state.nodes.filter(n => n.id !== id),
    links: state.links.filter(l => l.source_id !== id && l.target_id !== id)
  })),
  
  addLink: (link) => set((state) => ({
    links: [...state.links, link]
  })),
  
  removeLink: (id) => set((state) => ({
    links: state.links.filter(l => l.id !== id)
  })),
  
  setSelectedNode: (node) => set({ selectedNode: node }),
  setSelectedLink: (link) => set({ selectedLink: link }),
  
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterCategory: (category) => set({ filterCategory: category }),
  
  setAiSuggestions: (suggestions) => set({ aiSuggestions: suggestions }),
  setLoadingSuggestions: (loading) => set({ loadingSuggestions: loading }),
  
  getFilteredNodes: () => {
    const { nodes, searchQuery, filterCategory } = get();
    let filtered = nodes;
    
    if (filterCategory) {
      filtered = filtered.filter(n => n.category === filterCategory);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(n =>
        n.title.toLowerCase().includes(query) ||
        n.description?.toLowerCase().includes(query) ||
        n.tags?.some(t => t.toLowerCase().includes(query))
      );
    }
    
    return filtered;
  }
}));
