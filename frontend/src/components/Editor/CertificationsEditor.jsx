import React from 'react';
import { Plus, Trash2, Award } from 'lucide-react';

export default function CertificationsEditor({ certifications = [], onChange }) {
  const handleAdd = () => {
    const newCert = {
      id: 'cert-' + Date.now(),
      name: '',
      issuer: '',
      issueDate: '',
      expiryDate: '',
      credentialUrl: ''
    };
    onChange([...certifications, newCert]);
  };

  const handleUpdate = (id, field, value) => {
    onChange(
      certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const handleDelete = (id) => {
    onChange(certifications.filter((c) => c.id !== id));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: '0.8125rem', color: '#64748b' }}>
          {certifications.length} {certifications.length === 1 ? 'certification' : 'certifications'} listed
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleAdd}
        >
          <Plus size={14} /> Add Certification
        </button>
      </div>

      {certifications.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 10px', color: '#94a3b8', border: '1px dashed #cbd5e1', borderRadius: 8 }}>
          <Award size={28} style={{ margin: '0 auto 8px', display: 'block', opacity: 0.5 }} />
          <p style={{ fontSize: '0.85rem' }}>No certifications added yet.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 8 }}
            onClick={handleAdd}
          >
            + Add First Certification
          </button>
        </div>
      ) : (
        certifications.map((cert) => (
          <div key={cert.id} className="item-card">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 6 }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => handleDelete(cert.id)}
                title="Delete Certification"
                style={{ color: '#ef4444' }}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Certification Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. AWS Certified Solutions Architect"
                  value={cert.name || ''}
                  onChange={(e) => handleUpdate(cert.id, 'name', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Issuer / Organization</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Amazon Web Services"
                  value={cert.issuer || ''}
                  onChange={(e) => handleUpdate(cert.id, 'issuer', e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Issue Date</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 2023-04"
                  value={cert.issueDate || ''}
                  onChange={(e) => handleUpdate(cert.id, 'issueDate', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Credential URL</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. https://verify.issuer.com/id"
                  value={cert.credentialUrl || ''}
                  onChange={(e) => handleUpdate(cert.id, 'credentialUrl', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
