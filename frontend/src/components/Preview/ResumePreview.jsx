import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Download } from 'lucide-react';
import ModernTemplate from '../Templates/ModernTemplate';
import ClassicTemplate from '../Templates/ClassicTemplate';
import CreativeTemplate from '../Templates/CreativeTemplate';
import MinimalistTemplate from '../Templates/MinimalistTemplate';
import TechTemplate from '../Templates/TechTemplate';

export default function ResumePreview({ resumeData, onOpenExportModal }) {
  const [zoom, setZoom] = useState(0.9);

  const config = resumeData.config || {};
  const templateId = config.templateId || 'modern';

  // Calculate CSS variables for sheet
  const lineHeight = config.spacing === 'compact' ? 1.25 : (config.spacing === 'spacious' ? 1.55 : 1.4);
  const sectionSpacing = config.spacing === 'compact' ? '10px' : (config.spacing === 'spacious' ? '18px' : '14px');

  const sheetStyle = {
    '--resume-theme-color': config.themeColor || '#1e40af',
    '--resume-font-family': config.fontFamily ? `'${config.fontFamily}', sans-serif` : "'Inter', sans-serif",
    '--resume-line-height': lineHeight,
    '--resume-section-spacing': sectionSpacing,
  };

  const renderTemplate = () => {
    switch (templateId) {
      case 'classic':
        return <ClassicTemplate data={resumeData} />;
      case 'creative':
        return <CreativeTemplate data={resumeData} />;
      case 'minimalist':
        return <MinimalistTemplate data={resumeData} />;
      case 'tech':
        return <TechTemplate data={resumeData} />;
      case 'modern':
      default:
        return <ModernTemplate data={resumeData} />;
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(1.4, Number((prev + 0.1).toFixed(1))));
  const handleZoomOut = () => setZoom((prev) => Math.max(0.6, Number((prev - 0.1).toFixed(1))));
  const handleZoomReset = () => setZoom(0.9);

  return (
    <div className="preview-pane">
      {/* Floating Zoom & Action Toolbar */}
      <div className="preview-toolbar">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={handleZoomOut}
          title="Zoom Out"
        >
          <ZoomOut size={15} />
        </button>

        <span style={{ fontSize: '0.785rem', fontWeight: 600, minWidth: 40, textAlign: 'center', userSelect: 'none' }}>
          {Math.round(zoom * 100)}%
        </span>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={handleZoomIn}
          title="Zoom In"
        >
          <ZoomIn size={15} />
        </button>

        <div style={{ height: 16, width: 1, backgroundColor: '#cbd5e1' }} />

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={handleZoomReset}
          title="Fit View"
        >
          <Maximize2 size={14} />
          <span style={{ fontSize: '0.75rem' }}>Fit</span>
        </button>

        <div style={{ height: 16, width: 1, backgroundColor: '#cbd5e1' }} />

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onOpenExportModal}
        >
          <Download size={14} />
          <span>Export PDF</span>
        </button>
      </div>

      {/* A4 Printable Sheet Container */}
      <div
        className="resume-sheet-container"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
      >
        <div id="printable-resume" className="resume-sheet" style={sheetStyle}>
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
}
