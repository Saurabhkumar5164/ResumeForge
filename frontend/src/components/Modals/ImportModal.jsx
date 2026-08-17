import React, { useState } from 'react';
import { X, Upload, AlertCircle, FileCheck } from 'lucide-react';
import { storage } from '../../utils/storage';

export default function ImportModal({ isOpen, onClose, onImportData }) {
  const [error, setError] = useState(null);
  const [jsonText, setJsonText] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setError(null);
      const parsed = await storage.importFromJson(file);
      onImportData(parsed);
      onClose();
    } catch (err) {
      setError('Invalid resume JSON file: ' + err.message);
    }
  };

  const handlePasteImport = () => {
    try {
      setError(null);
      const parsed = JSON.parse(jsonText);
      onImportData(parsed);
      onClose();
    } catch (err) {
      setError('Invalid JSON syntax: ' + err.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Upload size={18} style={{ color: '#2563eb' }} />
            <h3 className="modal-title">Import Resume JSON</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {error && (
            <div
              style={{
                padding: '8px 12px',
                borderRadius: 6,
                backgroundColor: '#fef2f2',
                color: '#b91c1c',
                fontSize: '0.825rem',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* File Upload Option */}
          <div style={{ marginBottom: 16 }}>
            <label className="form-label">Upload JSON File</label>
            <div
              style={{
                border: '2px dashed #cbd5e1',
                borderRadius: 8,
                padding: '24px 16px',
                textAlign: 'center',
                background: '#fafbfc',
                cursor: 'pointer'
              }}
              onClick={() => document.getElementById('file-upload-input').click()}
            >
              <FileCheck size={28} style={{ margin: '0 auto 8px', color: '#64748b' }} />
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e40af' }}>
                Click to browse and upload .json
              </div>
              <input
                id="file-upload-input"
                type="file"
                accept=".json,application/json"
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
            </div>
          </div>

          <div style={{ textAlign: 'center', margin: '8px 0', fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
            — OR PASTE JSON TEXT —
          </div>

          <div className="form-group">
            <textarea
              className="form-textarea"
              rows={4}
              placeholder='{"personalInfo": {"fullName": "Alex Morgan"...}}'
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={handlePasteImport}
            disabled={!jsonText.trim()}
          >
            Import JSON
          </button>
        </div>
      </div>
    </div>
  );
}
