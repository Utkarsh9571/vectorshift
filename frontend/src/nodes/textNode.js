// textNode.js

import React, { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { Type } from 'lucide-react';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const cleanupEdges = useStore((state) => state.cleanupEdges);

  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [nodeWidth, setNodeWidth] = useState(200);

  const textareaRef = useRef(null);

  // Helper to extract valid JS variable names from {{ var }}
  const findVariables = (text) => {
    const matches = [];
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    return matches;
  };

  const handleTextChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    updateNodeField(id, 'text', val);
  };

  // Adjust height of textarea and width of node card dynamically
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }

    // Auto-adjust width based on the longest line of text
    const lines = currText.split('\n');
    const longestLine = Math.max(...lines.map(line => line.length));
    const newWidth = Math.min(Math.max(200, longestLine * 8 + 40), 450);
    setNodeWidth(newWidth);

    // Parse variables
    const vars = findVariables(currText);
    setVariables(vars);
  }, [currText]);

  // Clean up any edges connected to handles that are no longer present
  useEffect(() => {
    const validHandleIds = variables.map(v => `${id}-${v}`);
    cleanupEdges(id, validHandleIds);
  }, [variables, id, cleanupEdges]);

  // Build the list of handles (left-side variables + default right-side output)
  const handles = [
    ...variables.map((v, i) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${v}`,
      style: {
        top: `${(i + 1) * (100 / (variables.length + 1))}%`,
      },
      className: 'variable-handle'
    })),
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`
    }
  ];

  return (
    <div style={{ width: nodeWidth, transition: 'width 0.1s ease' }}>
      <BaseNode id={id} title="Text" icon={Type} handles={handles}>
        <div className="node-input-group">
          <label className="node-field-label">
            <span>Text</span>
            <textarea
              ref={textareaRef}
              value={currText}
              onChange={handleTextChange}
              className="node-textarea"
              rows={1}
            />
          </label>
        </div>
      </BaseNode>
    </div>
  );
};
