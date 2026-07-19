// databaseNode.js

import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { Database } from 'lucide-react';

export const DatabaseNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [dbType, setDbType] = useState(data?.dbType || 'postgres');
  const [query, setQuery] = useState(data?.query || 'SELECT * FROM users LIMIT 10;');

  const handleDbTypeChange = (e) => {
    const val = e.target.value;
    setDbType(val);
    updateNodeField(id, 'dbType', val);
  };

  const handleQueryChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    updateNodeField(id, 'query', val);
  };

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-params`
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-results`
    }
  ];

  return (
    <BaseNode id={id} title="Database" icon={Database} handles={handles}>
      <div className="node-input-group">
        <label className="node-field-label">
          <span>Database Type</span>
          <select 
            value={dbType} 
            onChange={handleDbTypeChange}
            className="node-select"
          >
            <option value="postgres">PostgreSQL</option>
            <option value="mongodb">MongoDB</option>
            <option value="redis">Redis</option>
          </select>
        </label>
        <label className="node-field-label">
          <span>Query</span>
          <textarea 
            value={query} 
            onChange={handleQueryChange} 
            className="node-textarea code-font"
            rows={2}
          />
        </label>
      </div>
    </BaseNode>
  );
};
