import React from 'react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Upload, 
  Save, 
  RotateCcw, 
  Layers, 
  ShieldCheck 
} from 'lucide-react';

export default function Navbar({
  onOpenSampleModal,
  onOpenAtsModal,
  onOpenExportModal,
  onOpenImportModal,
  onResetResume,
  onOpenSectionManager,
  atsScore,
}) {
  return (
    <header className="app-header">
      <div className="logo-container">
        <div className="logo-badge">
          <FileText size={20} />
        </div>
        <div>
          <span className="brand-title">ResumeForge</span>
          <span className="brand-tag">Free &bull; No Auth</span>
        </div>
      </div>

      <div className="header-actions">
        <button 
          className="btn btn-secondary btn-sm"
          onClick={onOpenSampleModal}
          title="Load pre-built industry sample resumes"
        >
          <Sparkles size={15} className="text-brand" style={{ color: '#2563eb' }} />
          <span>Samples</span>
        </button>

        <button 
          className="btn btn-secondary btn-sm"
          onClick={onOpenSectionManager}
          title="Reorder or hide resume sections"
        >
          <Layers size={15} />
          <span>Sections</span>
        </button>

        {/*<button */}
        {/*  className="btn btn-secondary btn-sm"*/}
        {/*  onClick={onOpenAtsModal}*/}
        {/*  title="Check ATS Compatibility Score & Tips"*/}
        {/*>*/}
        {/*  <ShieldCheck size={15} style={{ color: atsScore >= 80 ? '#10b981' : '#f59e0b' }} />*/}
        {/*  <span>ATS Score: {atsScore}%</span>*/}
        {/*</button>*/}

        <button 
          className="btn btn-ghost btn-sm"
          onClick={onOpenImportModal}
          title="Import JSON resume backup"
        >
          <Upload size={14} />
          <span>Import</span>
        </button>

        <button 
          className="btn btn-ghost btn-sm"
          onClick={onResetResume}
          title="Clear all fields"
        >
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>

        <button 
          className="btn btn-primary btn-sm"
          onClick={onOpenExportModal}
          title="Download PDF or Export JSON"
        >
          <Download size={15} />
          <span>Download PDF</span>
        </button>
      </div>
    </header>
  );
}
