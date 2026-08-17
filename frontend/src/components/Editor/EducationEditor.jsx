import React from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';

export default function EducationEditor({ educations = [], onChange }) {
  const [expandedId, setExpandedId] = React.useState(educations[0]?.id || null);

  const handleAdd = () => {
    const newEdu = {
      id: 'edu-' + Date.now(),
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: ''
    };
    onChange([newEdu, ...educations]);
    setExpandedId(newEdu.id);
  };

  const handleUpdate = (id, field, value) => {
    onChange(
      educations.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu))
    );
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    onChange(educations.filter((edu) => edu.id !== id));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {educations.length} {educations.length === 1 ? 'degree' : 'degrees'} listed
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAdd}
        >
          <Plus size={14} /> Add Education
        </button>
      </div>

      {educations.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <GraduationCap size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>No education history added yet.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAdd}
          >
            + Add Degree
          </button>
        </div>
      ) : (
        educations.map((edu, index) => {
          const isExpanded = expandedId === edu.id;
          return (
            <div key={edu.id || index} className="item-card">
              <div
                className="item-card-header"
                style={{ cursor: 'pointer' }}
                onClick={() => setExpandedId(isExpanded ? null : edu.id)}
              >
                <div>
                  <div className="item-card-title">
                    {edu.degree || 'Degree'} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {edu.institution || 'Institution'} &bull; {edu.startDate || 'Start'} - {edu.endDate || 'Graduation'}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => handleDelete(edu.id, e)}
                    title="Delete Education"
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
                      <label className="form-label">School / University / College *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. University of California, Berkeley"
                        value={edu.institution || ''}
                        onChange={(e) => handleUpdate(edu.id, 'institution', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Degree *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Bachelor of Science"
                        value={edu.degree || ''}
                        onChange={(e) => handleUpdate(edu.id, 'degree', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row-3">
                    <div className="form-group">
                      <label className="form-label">Field of Study / Major</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Computer Science"
                        value={edu.fieldOfStudy || ''}
                        onChange={(e) => handleUpdate(edu.id, 'fieldOfStudy', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Berkeley, CA"
                        value={edu.location || ''}
                        onChange={(e) => handleUpdate(edu.id, 'location', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">GPA / Honors</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. 3.85 / 4.0 or Cum Laude"
                        value={edu.gpa || ''}
                        onChange={(e) => handleUpdate(edu.id, 'gpa', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Start Date</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. 2015-08"
                        value={edu.startDate || ''}
                        onChange={(e) => handleUpdate(edu.id, 'startDate', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">End / Graduation Date</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. 2019-05"
                        value={edu.endDate || ''}
                        onChange={(e) => handleUpdate(edu.id, 'endDate', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Relevant Coursework or Highlights</label>
                    <textarea
                      rows={2}
                      className="form-textarea"
                      placeholder="e.g. Dean's Honors List. Coursework: Data Structures, Algorithms, Distributed Systems..."
                      value={edu.description || ''}
                      onChange={(e) => handleUpdate(edu.id, 'description', e.target.value)}
                    />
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
