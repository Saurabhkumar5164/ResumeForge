import React from 'react';
import { X, CheckCircle2, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';

export default function AtsScoreModal({ isOpen, onClose, feedback, isLoading, onRevalidate }) {
  if (!isOpen) return null;

  const score = feedback?.score || 0;
  const status = feedback?.status || 'Analyzing';
  const passed = feedback?.passedChecks || [];
  const improvements = feedback?.improvements || [];
  const wordCount = feedback?.wordCount || 0;
  const estimatedPages = feedback?.estimatedPages || 1;

  const scoreColor = score >= 85 ? '#10b981' : (score >= 65 ? '#f59e0b' : '#ef4444');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog modal-dialog-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={20} style={{ color: '#2563eb' }} />
            <h3 className="modal-title">ATS Resume Health &amp; Score</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <Sparkles className="animate-spin" size={32} style={{ color: '#2563eb', margin: '0 auto 12px' }} />
              <p>Analyzing resume content and ATS compatibility metrics...</p>
            </div>
          ) : (
            <div>
              {/* Score banner */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#f8fafc',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: 12,
                  padding: '16px 24px',
                  marginBottom: 20
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>OVERALL ATS RATING</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>{status}</div>
                  <div style={{ fontSize: '0.8125rem', color: '#64748b', marginTop: 2 }}>
                    Word Count: <strong>{wordCount} words</strong> &bull; Estimated Length: <strong>{estimatedPages} page{estimatedPages > 1 ? 's' : ''}</strong>
                  </div>
                </div>

                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    border: `5px solid ${scoreColor}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#ffffff'
                  }}
                >
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: scoreColor, lineHeight: 1 }}>
                    {score}
                  </span>
                  <span style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 600 }}>/ 100</span>
                </div>
              </div>

              {/* Passed Checks */}
              <div style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#166534', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={16} style={{ color: '#10b981' }} />
                  Passed Checks ({passed.length})
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {passed.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        fontSize: '0.825rem',
                        background: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        color: '#15803d',
                        padding: '6px 12px',
                        borderRadius: 6,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                      }}
                    >
                      <span>&bull;</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Improvements */}
              {improvements.length > 0 && (
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#9a3412', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <AlertCircle size={16} style={{ color: '#f97316' }} />
                    Actionable Recommendations ({improvements.length})
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {improvements.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          fontSize: '0.825rem',
                          background: '#fff7ed',
                          border: '1px solid #fed7aa',
                          color: '#c2410c',
                          padding: '6px 12px',
                          borderRadius: 6,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8
                        }}
                      >
                        <span>&bull;</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary btn-sm" onClick={onRevalidate}>
            Re-run Analysis
          </button>
          <button className="btn btn-primary btn-sm" onClick={onClose}>
            Got it, Back to Editing
          </button>
        </div>
      </div>
    </div>
  );
}
