// llmNode.js

import React from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { Cpu } from 'lucide-react';

export const LLMNode = ({ id, data }) => {
  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-system`,
      style: { top: '33%' }
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-prompt`,
      style: { top: '66%' }
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-response`
    }
  ];

  return (
    <BaseNode id={id} title="LLM" icon={Cpu} handles={handles}>
      <div className="node-static-text">
        <span>This is a Large Language Model. Connect a system prompt and user query to generate a response.</span>
      </div>
    </BaseNode>
  );
};
