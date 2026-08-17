import React from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, Briefcase } from 'lucide-react';

export default function ExperienceEditor({ experiences = [], onChange }) {
  const [expandedId, setExpandedId] = React.useState(experiences[0]?.id || null);

  const handleAddExperience = () => {
    const newExp = {
      id: 'exp-' + Date.now(),
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: ['']
    };
    onChange([newExp, ...experiences]);
    setExpandedId(newExp.id);
  };

  const handleUpdate = (id, field, value) => {
    onChange(
      experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    onChange(experiences.filter((exp) => exp.id !== id));
  };

  const handleHighlightChange = (expId, index, value) => {
    onChange(
      experiences.map((exp) => {
        if (exp.id !== expId) return exp;
        const newHighlights = [...(exp.highlights || [])];
        newHighlights[index] = value;
        return { ...exp, highlights: newHighlights };
      })
    );
  };

  const handleAddHighlight = (expId) => {
    onChange(
      experiences.map((exp) => {
        if (exp.id !== expId) return exp;
        return { ...exp, highlights: [...(exp.highlights || []), ''] };
      })
    );
  };

  const handleDeleteHighlight = (expId, index) => {
    onChange(
      experiences.map((exp) => {
        if (exp.id !== expId) return exp;
        const newHighlights = exp.highlights.filter((_, i) => i !== index);
        return { ...exp, highlights: newHighlights };
      })
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {experiences.length} {experiences.length === 1 ? 'position' : 'positions'} listed
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAddExperience}
        >
          <Plus size={14} /> Add Position
        </button>
      </div>

      {experiences.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <Briefcase size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>No work experience added yet.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAddExperience}
          >
            + Add First Experience
          </button>
        </div>
      ) : (
        experiences.map((exp, index) => {
          const isExpanded = expandedId === exp.id;
          return (
            <div key={exp.id || index} className="item-card">
              <div
                className="item-card-header"
                style={{ cursor: 'pointer' }}
                onClick={() => setExpandedId(isExpanded ? null : exp.id)}
              >
                <div>
                  <div className="item-card-title">
                    {exp.position || 'Untitled Position'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {exp.company || 'Company'} &bull; {exp.startDate || 'Start'} - {exp.current ? 'Present' : (exp.endDate || 'End')}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => handleDelete(exp.id, e)}
                    title="Delete Position"
                    style={{ color: '#ef4444' }}
                  >
                    <Trash2 size={14} />
                  </button>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </div>

              {isExpanded && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Position / Job Title *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Senior Software Engineer"
                        value={exp.position || ''}
                        onChange={(e) => handleUpdate(exp.id, 'position', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company / Organization *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Acme Corp"
                        value={exp.company || ''}
                        onChange={(e) => handleUpdate(exp.id, 'company', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row-3">
                    <div className="form-group">
                      <label className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. San Francisco, CA"
                        value={exp.location || ''}
                        onChange={(e) => handleUpdate(exp.id, 'location', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Start Date</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. 2021-03 or Mar 2021"
                        value={exp.startDate || ''}
                        onChange={(e) => handleUpdate(exp.id, 'startDate', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">End Date</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. 2023-12"
                        disabled={exp.current}
                        value={exp.current ? 'Present' : (exp.endDate || '')}
                        onChange={(e) => handleUpdate(exp.id, 'endDate', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={!!exp.current}
                        onChange={(e) => handleUpdate(exp.id, 'current', e.target.checked)}
                      />
                      <span>I currently work here</span>
                    </label>
                  </div>

                  {/* Bullet points accomplishments */}
                  <div style={{ marginTop: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label className="form-label" style={{ margin: 0 }}>Key Achievements &amp; Responsibilities</label>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '0.725rem', padding: '2px 7px' }}
                        onClick={() => handleAddHighlight(exp.id)}
                      >
                        + Add Bullet
                      </button>
                    </div>

                    {(exp.highlights || []).map((highlight, hIdx) => (
                      <div key={hIdx} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                        <textarea
                          rows={2}
                          className="form-textarea"
                          style={{ minHeight: 46, fontSize: '0.8125rem' }}
                          placeholder="e.g. Led redesign of customer checkout flow, boosting conversions by 28%..."
                          value={highlight}
                          onChange={(e) => handleHighlightChange(exp.id, hIdx, e.target.value)}
                        />
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleDeleteHighlight(exp.id, hIdx)}
                          title="Remove bullet"
                          style={{ color: '#ef4444', alignSelf: 'center' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
