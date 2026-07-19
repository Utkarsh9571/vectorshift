// toolbar.js

import React from 'react';
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="toolbar-title-container">
        <h2 className="toolbar-title">VectorShift Pipeline Builder</h2>
        <p className="toolbar-subtitle">Drag and drop nodes onto the canvas to construct your workflow</p>
      </div>
      <div className="toolbar-nodes-list">
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="timer" label="Timer" />
        <DraggableNode type="customCode" label="Custom Code" />
        <DraggableNode type="apiRequest" label="API Request" />
        <DraggableNode type="database" label="Database" />
        <DraggableNode type="conditional" label="Conditional" />
      </div>
    </div>
  );
};
