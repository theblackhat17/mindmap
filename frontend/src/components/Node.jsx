import React from 'react';
import { Handle, Position } from 'react-flow-renderer';
import { Tag, Edit2, Trash2 } from 'lucide-react';

export default function CustomNode({ data, selected }) {
  return (
    <div
      className={`
        relative min-w-[200px] rounded-lg p-4 shadow-lg
        transition-all duration-200
        ${selected ? 'ring-2 ring-blue-500 scale-105' : 'hover:scale-102'}
      `}
      style={{
        backgroundColor: data.color || '#3B82F6',
        opacity: 0.95
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-white border-2 border-current"
      />
      
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-white text-sm leading-tight">
            {data.title}
          </h3>
          
          {data.onEdit && data.onDelete && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  data.onEdit();
                }}
                className="p-1 hover:bg-white/20 rounded"
              >
                <Edit2 size={14} className="text-white" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  data.onDelete();
                }}
                className="p-1 hover:bg-white/20 rounded"
              >
                <Trash2 size={14} className="text-white" />
              </button>
            </div>
          )}
        </div>
        
        {data.description && (
          <p className="text-xs text-white/90 line-clamp-2">
            {data.description}
          </p>
        )}
        
        {data.category && (
          <div className="inline-block px-2 py-1 bg-white/20 rounded text-xs text-white font-medium">
            {data.category}
          </div>
        )}
        
        {data.tags && data.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {data.tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded text-xs text-white"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
            {data.tags.length > 3 && (
              <span className="text-xs text-white/70">
                +{data.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-white border-2 border-current"
      />
    </div>
  );
}
