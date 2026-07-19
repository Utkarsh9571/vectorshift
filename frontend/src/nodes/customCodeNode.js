// customCodeNode.js

import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { Code2 } from 'lucide-react';

export const CustomCodeNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [language, setLanguage] = useState(data?.language || 'python');
  const [code, setCode] = useState(data?.code || 'def main(input):\n    return input');

  const handleLanguageChange = (e) => {
    const val = e.target.value;
    setLanguage(val);
    updateNodeField(id, 'language', val);
  };

  const handleCodeChange = (e) => {
    const val = e.target.value;
    setCode(val);
    updateNodeField(id, 'code', val);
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
      id: `${id}-output`
    }
  ];

  return (
    <BaseNode id={id} title="Custom Code" icon={Code2} handles={handles}>
      <div className="node-input-group">
        <label className="node-field-label">
          <span>Language</span>
          <select 
            value={language} 
            onChange={handleLanguageChange}
            className="node-select"
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="sql">SQL</option>
          </select>
        </label>
        <label className="node-field-label">
          <span>Code</span>
          <textarea
            value={code} 
            onChange={handleCodeChange} 
            className="node-textarea code-font"
            rows={3}
          />
        </label>
      </div>
    </BaseNode>
  );
};
