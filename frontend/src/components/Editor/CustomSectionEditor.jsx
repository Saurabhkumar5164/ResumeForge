import React from 'react';
import { Plus, Trash2, Layers } from 'lucide-react';

export default function CustomSectionEditor({ customSections = [], onChange }) {
  const handleAddSection = () => {
    const newSec = {
      id: 'cs-' + Date.now(),
      title: 'Custom Section',
      items: [
        {
          id: 'ci-' + Date.now(),
          title: '',
          subtitle: '',
          date: '',
          description: ''
        }
      ]
    };
    onChange([...customSections, newSec]);
  };

  const handleUpdateTitle = (id, title) => {
    onChange(
      customSections.map((cs) => (cs.id === id ? { ...cs, title } : cs))
    );
  };

  const handleDeleteSection = (id) => {
    onChange(customSections.filter((cs) => cs.id !== id));
  };

  const handleAddItem = (sectionId) => {
    onChange(
      customSections.map((cs) => {
        if (cs.id !== sectionId) return cs;
        const newItem = {
          id: 'ci-' + Date.now(),
          title: '',
          subtitle: '',
          date: '',
          description: ''
        };
        return { ...cs, items: [...(cs.items || []), newItem] };
      })
    );
  };

  const handleUpdateItem = (sectionId, itemId, field, value) => {
    onChange(
      customSections.map((cs) => {
        if (cs.id !== sectionId) return cs;
        return {
          ...cs,
          items: cs.items.map((it) => (it.id === itemId ? { ...it, [field]: value } : it))
        };
      })
    );
  };

  const handleDeleteItem = (sectionId, itemId) => {
    onChange(
      customSections.map((cs) => {
        if (cs.id !== sectionId) return cs;
        return {
          ...cs,
          items: cs.items.filter((it) => it.id !== itemId)
        };
      })
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {customSections.length} custom {customSections.length === 1 ? 'section' : 'sections'}
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAddSection}
        >
          <Plus size={14} /> Add Custom Section
        </button>
      </div>

      {customSections.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <Layers size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>Add custom sections like Volunteering, Publications, or Awards.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAddSection}
          >
            + Add Custom Section
          </button>
        </div>
      ) : (
        customSections.map((cs) => (
          <div key={cs.id} className="item-card" style={{ border: '1.5px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
              <input
                type="text"
                className="form-input"
                style={{ fontWeight: 700, fontSize: '0.95rem' }}
                placeholder="Section Title (e.g. Publications, Volunteering)"
                value={cs.title}
                onChange={(e) => handleUpdateTitle(cs.id, e.target.value)}
              />
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => handleDeleteSection(cs.id)}
                title="Delete Entire Section"
                style={{ color: '#ef4444' }}
              >
                <Trash2 size={15} />
              </button>
            </div>

            {/* Items */}
            {(cs.items || []).map((item) => (
              <div key={item.id} style={{ background: '#f8fafc', padding: 10, borderRadius: 6, marginBottom: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleDeleteItem(cs.id, item.id)}
                    style={{ color: '#ef4444', padding: '2px 4px' }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Title / Role</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Lead Volunteer"
                      value={item.title || ''}
                      onChange={(e) => handleUpdateItem(cs.id, item.id, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Organization / Subtitle</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Red Cross"
                      value={item.subtitle || ''}
                      onChange={(e) => handleUpdateItem(cs.id, item.id, 'subtitle', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Date Range / Year</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. 2021 - Present"
                    value={item.date || ''}
                    onChange={(e) => handleUpdateItem(cs.id, item.id, 'date', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    placeholder="Brief description..."
                    value={item.description || ''}
                    onChange={(e) => handleUpdateItem(cs.id, item.id, 'description', e.target.value)}
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', marginTop: 6 }}
              onClick={() => handleAddItem(cs.id)}
            >
              + Add Item to {cs.title || 'Section'}
            </button>
          </div>
        ))
      )}
    </div>
  );
}
