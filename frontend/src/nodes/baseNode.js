// baseNode.js

import React from 'react';
import { Handle } from 'reactflow';
import { useStore } from '../store';
import { Trash2 } from 'lucide-react';

export const BaseNode = ({ id, title, icon: Icon, children, handles = [] }) => {
  const deleteNode = useStore((state) => state.deleteNode);

  return (
    <div className="custom-node-card">
      {/* Node Handles */}
      {handles.map((handle, index) => (
        <Handle
          key={`${id}-handle-${index}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
          className={`node-handle ${handle.type}-handle ${handle.className || ''}`}
        />
      ))}

      {/* Node Header */}
      <div className="custom-node-header">
        <div className="header-title-container">
          {Icon && <Icon className="header-icon" size={16} />}
          <span className="header-title-text">{title}</span>
        </div>
        <button 
          onClick={() => deleteNode(id)} 
          className="node-delete-btn"
          title="Delete Node"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {/* Node Content */}
      <div className="custom-node-body">
        {children}
      </div>
    </div>
  );
};
