import React from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';

export default function ProjectsEditor({ projects = [], onChange }) {
  const [expandedId, setExpandedId] = React.useState(projects[0]?.id || null);

  const handleAdd = () => {
    const newPrj = {
      id: 'prj-' + Date.now(),
      title: '',
      subtitle: '',
      technologies: '',
      liveLink: '',
      githubLink: '',
      startDate: '',
      endDate: '',
      highlights: ['']
    };
    onChange([newPrj, ...projects]);
    setExpandedId(newPrj.id);
  };

  const handleUpdate = (id, field, value) => {
    onChange(
      projects.map((prj) => (prj.id === id ? { ...prj, [field]: value } : prj))
    );
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    onChange(projects.filter((prj) => prj.id !== id));
  };

  const handleHighlightChange = (prjId, index, value) => {
    onChange(
      projects.map((prj) => {
        if (prj.id !== prjId) return prj;
        const newHighlights = [...(prj.highlights || [])];
        newHighlights[index] = value;
        return { ...prj, highlights: newHighlights };
      })
    );
  };

  const handleAddHighlight = (prjId) => {
    onChange(
      projects.map((prj) => {
        if (prj.id !== prjId) return prj;
        return { ...prj, highlights: [...(prj.highlights || []), ''] };
      })
    );
  };

  const handleDeleteHighlight = (prjId, index) => {
    onChange(
      projects.map((prj) => {
        if (prj.id !== prjId) return prj;
        const newHighlights = prj.highlights.filter((_, i) => i !== index);
        return { ...prj, highlights: newHighlights };
      })
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {projects.length} {projects.length === 1 ? 'project' : 'projects'} listed
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAdd}
        >
          <Plus size={14} /> Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <FolderGit2 size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>No projects added yet.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAdd}
          >
            + Add First Project
          </button>
        </div>
      ) : (
        projects.map((prj, index) => {
          const isExpanded = expandedId === prj.id;
          return (
            <div key={prj.id || index} className="item-card">
              <div
                className="item-card-header"
                style={{ cursor: 'pointer' }}
                onClick={() => setExpandedId(isExpanded ? null : prj.id)}
              >
                <div>
                  <div className="item-card-title">
                    {prj.title || 'Untitled Project'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {prj.technologies ? `Stack: ${prj.technologies}` : 'No tech stack defined'}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => handleDelete(prj.id, e)}
                    title="Delete Project"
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
                      <label className="form-label">Project Title *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Real-Time Chat Engine"
                        value={prj.title || ''}
                        onChange={(e) => handleUpdate(prj.id, 'title', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Subtitle / Description</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Distributed WebSocket Messaging Platform"
                        value={prj.subtitle || ''}
                        onChange={(e) => handleUpdate(prj.id, 'subtitle', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tech Stack / Tools Used</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. React, Spring Boot, Redis, Docker, AWS"
                      value={prj.technologies || ''}
                      onChange={(e) => handleUpdate(prj.id, 'technologies', e.target.value)}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Live Demo / App URL</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. https://myproject.dev"
                        value={prj.liveLink || ''}
                        onChange={(e) => handleUpdate(prj.id, 'liveLink', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">GitHub / Repo URL</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. https://github.com/user/project"
                        value={prj.githubLink || ''}
                        onChange={(e) => handleUpdate(prj.id, 'githubLink', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Highlights */}
                  <div style={{ marginTop: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label className="form-label" style={{ margin: 0 }}>Project Details &amp; Bullet Points</label>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '0.725rem', padding: '2px 7px' }}
                        onClick={() => handleAddHighlight(prj.id)}
                      >
                        + Add Bullet
                      </button>
                    </div>

                    {(prj.highlights || []).map((highlight, hIdx) => (
                      <div key={hIdx} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                        <textarea
                          rows={2}
                          className="form-textarea"
                          style={{ minHeight: 46, fontSize: '0.8125rem' }}
                          placeholder="e.g. Architected custom caching layer with Redis, reducing latency by 40%..."
                          value={highlight}
                          onChange={(e) => handleHighlightChange(prj.id, hIdx, e.target.value)}
                        />
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleDeleteHighlight(prj.id, hIdx)}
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
