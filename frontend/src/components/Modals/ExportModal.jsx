import React, { useState } from 'react';
import { X, Printer, Server, FileJson, CheckCircle2, Loader2, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { apiService } from '../../services/apiService';
import { pdfExportService } from '../../services/pdfExportService';
import { storage } from '../../utils/storage';

export default function ExportModal({ isOpen, onClose, resumeData }) {
  const [isBackendLoading, setIsBackendLoading] = useState(false);
  const [isClientLoading, setIsClientLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  if (!isOpen) return null;

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  const handleClientPrint = () => {
    pdfExportService.triggerPrint();
    triggerCelebration();
    onClose();
  };

  const handleHtml2Pdf = async () => {
    try {
      setIsClientLoading(true);
      setStatusMessage('Rendering client-side PDF...');
      await pdfExportService.exportWithHtml2Pdf('printable-resume', resumeData?.personalInfo?.fullName);
      triggerCelebration();
      setStatusMessage('PDF Downloaded successfully!');
      setTimeout(() => {
        onClose();
        setStatusMessage(null);
      }, 1000);
    } catch (err) {
      console.error(err);
      setStatusMessage('Failed client-side generation. Please use Browser Print or Backend API.');
    } finally {
      setIsClientLoading(false);
    }
  };

  const handleBackendDownload = async () => {
    try {
      setIsBackendLoading(true);
      setStatusMessage('Spring Boot backend generating crisp vector PDF...');
      await apiService.downloadPdfFromBackend(resumeData);
      triggerCelebration();
      setStatusMessage('Downloaded from Spring Boot backend!');
      setTimeout(() => {
        onClose();
        setStatusMessage(null);
      }, 1000);
    } catch (err) {
      console.error(err);
      setStatusMessage('Backend PDF generation failed or server unreachable. You can use Browser Print.');
    } finally {
      setIsBackendLoading(false);
    }
  };

  const handleJsonBackup = () => {
    const filename = resumeData?.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName.replace(/[^a-zA-Z0-9_-]/g, '_')}_Resume_Backup.json`
      : 'resume-backup.json';
    storage.exportToJson(resumeData, filename);
    setStatusMessage('JSON Backup saved!');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Download size={18} style={{ color: '#2563eb' }} />
            <h3 className="modal-title">Download &amp; Export Options</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {statusMessage && (
            <div
              style={{
                padding: '8px 12px',
                borderRadius: 6,
                backgroundColor: '#eff6ff',
                color: '#1e40af',
                fontSize: '0.825rem',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <CheckCircle2 size={16} />
              <span>{statusMessage}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Option 1: Browser Print / Direct Vector */}
            <div
              style={{
                border: '1.5px solid #e2e8f0',
                borderRadius: 8,
                padding: 14,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.925rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Printer size={16} style={{ color: '#2563eb' }} />
                  <span>Browser Print to PDF (Recommended)</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 2 }}>
                  100% crisp vector fonts, clickable links, perfect A4 pagination.
                </div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={handleClientPrint}>
                Print / Save PDF
              </button>
            </div>

            {/* Option 2: Spring Boot Backend API PDF */}
            {/*<div*/}
            {/*  style={{*/}
            {/*    border: '1.5px solid #e2e8f0',*/}
            {/*    borderRadius: 8,*/}
            {/*    padding: 14,*/}
            {/*    display: 'flex',*/}
            {/*    justifyContent: 'space-between',*/}
            {/*    alignItems: 'center',*/}
            {/*    gap: 12*/}
            {/*  }}*/}
            {/*>*/}
            {/*  <div>*/}
            {/*    <div style={{ fontWeight: 700, fontSize: '0.925rem', display: 'flex', alignItems: 'center', gap: 6 }}>*/}
            {/*      <Server size={16} style={{ color: '#0f766e' }} />*/}
            {/*      <span>Spring Boot Backend PDF API</span>*/}
            {/*    </div>*/}
            {/*    <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 2 }}>*/}
            {/*      Server-side rendering via Spring Boot REST service.*/}
            {/*    </div>*/}
            {/*  </div>*/}
            {/*  <button*/}
            {/*    className="btn btn-secondary btn-sm"*/}
            {/*    onClick={handleBackendDownload}*/}
            {/*    disabled={isBackendLoading}*/}
            {/*  >*/}
            {/*    {isBackendLoading ? <Loader2 className="animate-spin" size={14} /> : <Download size={14} />}*/}
            {/*    <span>Generate (Server)</span>*/}
            {/*  </button>*/}
            {/*</div>*/}

            {/* Option 3: Instant HTML2PDF Download */}
            <div
              style={{
                border: '1.5px solid #e2e8f0',
                borderRadius: 8,
                padding: 14,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.925rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Download size={16} style={{ color: '#9333ea' }} />
                  <span>Direct Download (.pdf)</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 2 }}>
                  One-click instant client-side file download.
                </div>
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={handleHtml2Pdf}
                disabled={isClientLoading}
              >
                {isClientLoading ? <Loader2 className="animate-spin" size={14} /> : <Download size={14} />}
                <span>Download</span>
              </button>
            </div>

            {/* Option 4: Save JSON backup */}
            <div
              style={{
                border: '1.5px dashed #cbd5e1',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                background: '#fafbfc'
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FileJson size={16} style={{ color: '#475569' }} />
                  <span>Save JSON Backup File</span>
                </div>
                <div style={{ fontSize: '0.775rem', color: '#64748b', marginTop: 1 }}>
                  Export raw data so you can import and edit anytime.
                </div>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={handleJsonBackup}>
                Export JSON
              </button>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
