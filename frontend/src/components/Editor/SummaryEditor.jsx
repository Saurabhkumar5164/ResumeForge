import React from 'react';
import { Sparkles } from 'lucide-react';

const SUGGESTIONS = [
  'Results-driven professional with 5+ years of experience delivering high-impact solutions in fast-paced team environments.',
  'Detail-oriented specialist with a strong background in software engineering, distributed systems, and modern web architectures.',
  'Strategic leader with proven expertise in product execution, user-centered design, and cross-functional team management.',
];

export default function SummaryEditor({ summary, onChange }) {
  return (
    <div>
      <div className="form-group">
        <label className="form-label">
          <span>Professional Summary / Objective</span>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            {summary ? summary.length : 0} characters
          </span>
        </label>
        <textarea
          className="form-textarea"
          placeholder="Briefly describe your career background, core competencies, and key achievements..."
          rows={4}
          value={summary || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>

      <div style={{ marginTop: 8 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
          <Sparkles size={12} style={{ color: '#2563eb' }} /> Quick Starters:
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {SUGGESTIONS.map((text, idx) => (
            <button
              key={idx}
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ textAlign: 'left', justifyContent: 'flex-start', fontSize: '0.75rem', padding: '4px 8px', whiteSpace: 'normal' }}
              onClick={() => onChange(text)}
            >
              + {text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
