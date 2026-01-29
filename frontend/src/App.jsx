import React from 'react';
import MindMap from './components/MindMap';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import { useStore } from './services/store';

function App() {
  const { sidebarOpen } = useStore();

  return (
    <div className="w-full h-screen overflow-hidden bg-dark-bg">
      <Sidebar />
      
      <div 
        className="absolute top-4 z-30 transition-all duration-300"
        style={{ 
          left: sidebarOpen ? '336px' : '80px',
          right: '16px'
        }}
      >
        <SearchBar />
      </div>

      <MindMap />
    </div>
  );
}

export default App;
