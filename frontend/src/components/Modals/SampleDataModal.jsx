import React from 'react';
import { X, Sparkles, Code, Briefcase, Palette, FileSpreadsheet } from 'lucide-react';
import { SAMPLE_RESUMES } from '../../data/sampleResumes';

export default function SampleDataModal({ isOpen, onClose, onSelectSample }) {
  if (!isOpen) return null;

  const samples = [
    {
      id: 'software-engineer',
      title: 'Senior Software Engineer',
      category: 'Tech & Engineering',
      desc: 'Java, Spring Boot, React, Kafka, Cloud microservices & distributed architecture.',
      icon: <Code size={20} style={{ color: '#2563eb' }} />,
      data: SAMPLE_RESUMES.softwareEngineer.data
    },
    {
      id: 'product-manager',
      title: 'Lead Product Manager',
      category: 'Product & Strategy',
      desc: 'Product roadmaps, customer discovery, A/B testing, user journey mapping, and ARR growth metrics.',
      icon: <Briefcase size={20} style={{ color: '#0f766e' }} />,
      data: SAMPLE_RESUMES.productManager.data
    },
    {
      id: 'uiux-designer',
      title: 'Senior UI/UX Designer',
      category: 'Design & Creative',
      desc: 'Design systems, Figma tokens, usability heuristics, wireframing, and interactive prototypes.',
      icon: <Palette size={20} style={{ color: '#9333ea' }} />,
      data: SAMPLE_RESUMES.uiuxDesigner.data
    }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} style={{ color: '#2563eb' }} />
            <h3 className="modal-title">Load Sample Resume</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 14 }}>
            Choose a professionally crafted sample resume to explore different templates and customization styles.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {samples.map((s) => (
              <div
                key={s.id}
                onClick={() => {
                  onSelectSample(s.data);
                  onClose();
                }}
                style={{
                  border: '1.5px solid #e2e8f0',
                  borderRadius: 10,
                  padding: '12px 14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  transition: 'all 0.15s ease',
                  background: '#ffffff'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#2563eb';
                  e.currentTarget.style.backgroundColor = '#eff6ff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.backgroundColor = '#ffffff';
                }}
              >
                <div style={{ marginTop: 2 }}>{s.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>{s.title}</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#2563eb', marginBottom: 2 }}>{s.category}</div>
                  <div style={{ fontSize: '0.8125rem', color: '#64748b' }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
