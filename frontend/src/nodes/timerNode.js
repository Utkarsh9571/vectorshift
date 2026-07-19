// timerNode.js

import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';
import { Clock } from 'lucide-react';

export const TimerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [delay, setDelay] = useState(data?.delay || 5);

  const handleDelayChange = (e) => {
    const val = Number(e.target.value);
    setDelay(val);
    updateNodeField(id, 'delay', val);
  };

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-trigger`
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-completed`
    }
  ];

  return (
    <BaseNode id={id} title="Timer" icon={Clock} handles={handles}>
      <div className="node-input-group">
        <label className="node-field-label">
          <span>Delay (seconds)</span>
          <input 
            type="number" 
            min="0"
            max="3600"
            value={delay} 
            onChange={handleDelayChange} 
            className="node-input-text"
          />
        </label>
      </div>
    </BaseNode>
  );
};
