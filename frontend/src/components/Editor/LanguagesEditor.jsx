import React from 'react';
import { Plus, Trash2, Languages } from 'lucide-react';

const PROFICIENCY_LEVELS = [
  'Native / Bilingual',
  'Fluent',
  'Professional Working',
  'Intermediate',
  'Elementary'
];

export default function LanguagesEditor({ languages = [], onChange }) {
  const handleAdd = () => {
    const newLang = {
      id: 'lang-' + Date.now(),
      name: '',
      proficiency: 'Professional Working'
    };
    onChange([...languages, newLang]);
  };

  const handleUpdate = (id, field, value) => {
    onChange(
      languages.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  };

  const handleDelete = (id) => {
    onChange(languages.filter((l) => l.id !== id));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {languages.length} {languages.length === 1 ? 'language' : 'languages'} listed
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAdd}
        >
          <Plus size={14} /> Add Language
        </button>
      </div>

      {languages.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <Languages size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>No languages added yet.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAdd}
          >
            + Add First Language
          </button>
        </div>
      ) : (
        languages.map((lang) => (
          <div key={lang.id} className="item-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="form-group" style={{ flex: 1, margin: 0 }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. English, Spanish, French"
                  value={lang.name || ''}
                  onChange={(e) => handleUpdate(lang.id, 'name', e.target.value)}
                />
              </div>

              <div className="form-group" style={{ flex: 1, margin: 0 }}>
                <select
                  className="form-select"
                  value={lang.proficiency || 'Professional Working'}
                  onChange={(e) => handleUpdate(lang.id, 'proficiency', e.target.value)}
                >
                  {PROFICIENCY_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => handleDelete(lang.id)}
                title="Delete Language"
                style={{ color: '#ef4444' }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
