import React from 'react';
import { X, Eye, EyeOff, Layers, Check } from 'lucide-react';

const ALL_SECTIONS = [
  { id: 'personalInfo', label: 'Personal Information' },
  { id: 'summary', label: 'Professional Summary' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'skills', label: 'Skills & Competencies' },
  { id: 'projects', label: 'Projects & Portfolio' },
  { id: 'education', label: 'Education & Degrees' },
  { id: 'certifications', label: 'Certifications & Awards' },
  { id: 'languages', label: 'Languages' },
  { id: 'customSections', label: 'Custom Sections' },
];

export default function SectionManagerModal({ isOpen, onClose, config, onChangeConfig }) {
  if (!isOpen) return null;

  const visibleSections = config?.visibleSections || {};

  const toggleVisibility = (sectionId) => {
    const isCurrentlyVisible = visibleSections[sectionId] !== false;
    onChangeConfig({
      ...config,
      visibleSections: {
        ...visibleSections,
        [sectionId]: !isCurrentlyVisible,
      },
    });
  };

  const showAll = () => {
    const allTrue = {};
    ALL_SECTIONS.forEach((s) => (allTrue[s.id] = true));
    onChangeConfig({ ...config, visibleSections: allTrue });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={18} style={{ color: '#2563eb' }} />
            <h3 className="modal-title">Manage Resume Sections</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 14 }}>
            Toggle which sections appear on your final resume document and PDF export.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ALL_SECTIONS.map((sec) => {
              const isVisible = visibleSections[sec.id] !== false;
              return (
                <div
                  key={sec.id}
                  onClick={() => toggleVisibility(sec.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 8,
                    border: '1px solid',
                    borderColor: isVisible ? '#bfdbfe' : '#e2e8f0',
                    backgroundColor: isVisible ? '#eff6ff' : '#f8fafc',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: isVisible ? '#1e3a8a' : '#64748b' }}>
                    {sec.label}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: isVisible ? '#2563eb' : '#94a3b8' }}>
                      {isVisible ? 'Visible' : 'Hidden'}
                    </span>
                    {isVisible ? (
                      <Eye size={17} style={{ color: '#2563eb' }} />
                    ) : (
                      <EyeOff size={17} style={{ color: '#94a3b8' }} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <button className="btn btn-secondary btn-sm" onClick={showAll}>
            Show All Sections
          </button>
          <button className="btn btn-primary btn-sm" onClick={onClose}>
            <Check size={14} /> Done
          </button>
        </div>
      </div>
    </div>
  );
}
