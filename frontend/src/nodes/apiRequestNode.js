// apiRequestNode.js

import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { Globe } from 'lucide-react';

export const APIRequestNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/data');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handleUrlChange = (e) => {
    const val = e.target.value;
    setUrl(val);
    updateNodeField(id, 'url', val);
  };

  const handleMethodChange = (e) => {
    const val = e.target.value;
    setMethod(val);
    updateNodeField(id, 'method', val);
  };

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-trigger`
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-params`,
      style: { top: '70%' }
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-response`,
      style: { top: '30%' }
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-status`,
      style: { top: '70%' }
    }
  ];

  return (
    <BaseNode id={id} title="API Request" icon={Globe} handles={handles}>
      <div className="node-input-group">
        <label className="node-field-label">
          <span>Method</span>
          <select 
            value={method} 
            onChange={handleMethodChange}
            className="node-select"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </label>
        <label className="node-field-label">
          <span>URL</span>
          <input 
            type="text" 
            value={url} 
            onChange={handleUrlChange} 
            className="node-input-text"
          />
        </label>
      </div>
    </BaseNode>
  );
};
