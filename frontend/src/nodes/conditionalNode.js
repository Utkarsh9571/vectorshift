// conditionalNode.js

import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { GitBranch } from 'lucide-react';

export const ConditionalNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [value, setValue] = useState(data?.value || '');

  const handleConditionChange = (e) => {
    const val = e.target.value;
    setCondition(val);
    updateNodeField(id, 'condition', val);
  };

  const handleValueChange = (e) => {
    const val = e.target.value;
    setValue(val);
    updateNodeField(id, 'value', val);
  };

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-input`
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-true`,
      style: { top: '30%', backgroundColor: '#10b981' },
      className: 'handle-true'
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-false`,
      style: { top: '70%', backgroundColor: '#ef4444' },
      className: 'handle-false'
    }
  ];

  return (
    <BaseNode id={id} title="Conditional" icon={GitBranch} handles={handles}>
      <div className="node-input-group">
        <label className="node-field-label">
          <span>Condition</span>
          <select 
            value={condition} 
            onChange={handleConditionChange}
            className="node-select"
          >
            <option value="equals">Equals</option>
            <option value="not_equals">Not Equals</option>
            <option value="contains">Contains</option>
            <option value="greater_than">Greater Than</option>
          </select>
        </label>
        <label className="node-field-label">
          <span>Value</span>
          <input 
            type="text" 
            value={value} 
            onChange={handleValueChange} 
            className="node-input-text"
          />
        </label>
      </div>
    </BaseNode>
  );
};
