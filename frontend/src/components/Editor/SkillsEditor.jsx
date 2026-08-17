import React, { useState } from 'react';
import { Plus, Trash2, X, Tag } from 'lucide-react';

export default function SkillsEditor({ skills = [], onChange }) {
  const [newTagInputs, setNewTagInputs] = useState({});

  const handleAddCategory = () => {
    const newSkill = {
      id: 'sk-' + Date.now(),
      category: 'New Skill Group',
      items: []
    };
    onChange([...skills, newSkill]);
  };

  const handleCategoryNameChange = (id, newName) => {
    onChange(
      skills.map((s) => (s.id === id ? { ...s, category: newName } : s))
    );
  };

  const handleDeleteCategory = (id) => {
    onChange(skills.filter((s) => s.id !== id));
  };

  const handleAddTag = (skillId) => {
    const text = (newTagInputs[skillId] || '').trim();
    if (!text) return;

    onChange(
      skills.map((s) => {
        if (s.id !== skillId) return s;
        if (s.items.includes(text)) return s;
        return { ...s, items: [...s.items, text] };
      })
    );

    setNewTagInputs({ ...newTagInputs, [skillId]: '' });
  };

  const handleRemoveTag = (skillId, tagToRemove) => {
    onChange(
      skills.map((s) => {
        if (s.id !== skillId) return s;
        return { ...s, items: s.items.filter((t) => t !== tagToRemove) };
      })
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {skills.length} skill {skills.length === 1 ? 'group' : 'groups'}
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAddCategory}
        >
          <Plus size={14} /> Add Skill Group
        </button>
      </div>

      {skills.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <Tag size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>No skills added yet.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAddCategory}
          >
            + Add First Skill Group
          </button>
        </div>
      ) : (
        skills.map((skill) => (
          <div key={skill.id} className="item-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
              <input
                type="text"
                className="form-input"
                style={{ fontWeight: 600, fontSize: '0.875rem' }}
                placeholder="e.g. Languages, Cloud, Frameworks"
                value={skill.category}
                onChange={(e) => handleCategoryNameChange(skill.id, e.target.value)}
              />
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => handleDeleteCategory(skill.id)}
                title="Delete Group"
                style={{ color: '#ef4444' }}
              >
                <Trash2 size={14} />
              </button>
            </div>

            {/* Tag list */}
            <div className="chip-container">
              {(skill.items || []).map((tag, idx) => (
                <span key={idx} className="chip">
                  <span>{tag}</span>
                  <span
                    className="chip-remove"
                    onClick={() => handleRemoveTag(skill.id, tag)}
                  >
                    <X size={12} />
                  </span>
                </span>
              ))}
            </div>

            {/* Add tag input */}
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <input
                type="text"
                className="form-input"
                style={{ fontSize: '0.8125rem', padding: '4px 8px' }}
                placeholder="Type skill & press Enter (e.g. Java, Docker)"
                value={newTagInputs[skill.id] || ''}
                onChange={(e) => setNewTagInputs({ ...newTagInputs, [skill.id]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag(skill.id);
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleAddTag(skill.id)}
              >
                Add
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
