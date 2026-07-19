// submit.js

import React, { useState } from 'react';
import { useStore } from './store';
import { CheckCircle2, AlertTriangle, Loader2, X } from 'lucide-react';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setModalOpen(true);

    const formData = new FormData();
    formData.append('pipeline', JSON.stringify({ nodes, edges }));

    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to submit pipeline');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-container">
        <button onClick={handleSubmit} className="btn-submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="spinner" size={16} />
              <span>Submitting...</span>
            </>
          ) : (
            'Submit Pipeline'
          )}
        </button>
      </div>

      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content card-glassmorphism animate-in">
            <button className="modal-close-btn" onClick={() => setModalOpen(false)}>
              <X size={16} />
            </button>
            
            <div className="modal-header">
              <h3>Pipeline Submission Summary</h3>
            </div>

            <div className="modal-body">
              {loading && (
                <div className="modal-loading">
                  <Loader2 className="spinner large-spinner" size={40} />
                  <p>Analyzing pipeline structure...</p>
                </div>
              )}

              {error && (
                <div className="modal-error">
                  <AlertTriangle className="error-icon" size={40} />
                  <h4>Submission Failed</h4>
                  <p>{error}</p>
                </div>
              )}

              {result && (
                <div className="modal-results">
                  <div className="status-banner">
                    {result.is_dag ? (
                      <div className="badge-success">
                        <CheckCircle2 size={24} />
                        <div>
                          <strong>Valid Workflow (DAG)</strong>
                          <span className="badge-subtitle">No cyclic loops detected</span>
                        </div>
                      </div>
                    ) : (
                      <div className="badge-danger">
                        <AlertTriangle size={24} />
                        <div>
                          <strong>Invalid Workflow (Cycle Detected)</strong>
                          <span className="badge-subtitle">Pipeline contains loops</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="metrics-grid">
                    <div className="metric-card">
                      <span className="metric-value">{result.num_nodes}</span>
                      <span className="metric-label">Total Nodes</span>
                    </div>
                    <div className="metric-card">
                      <span className="metric-value">{result.num_edges}</span>
                      <span className="metric-label">Total Edges</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-modal-close" onClick={() => setModalOpen(false)}>
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
