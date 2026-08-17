import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Toolbar from './components/Toolbar';
import EditorContainer from './components/Editor/EditorContainer';
import ResumePreview from './components/Preview/ResumePreview';
import AtsScoreModal from './components/Modals/AtsScoreModal';
import SampleDataModal from './components/Modals/SampleDataModal';
import ExportModal from './components/Modals/ExportModal';
import ImportModal from './components/Modals/ImportModal';
import SectionManagerModal from './components/Modals/SectionManagerModal';

import { DEFAULT_RESUME_DATA } from './data/initialState';
import { SAMPLE_RESUMES } from './data/sampleResumes';
import { storage } from './utils/storage';
import { apiService } from './services/apiService';

export default function App() {
  // Load saved state or default to realistic software engineer sample
  const [resumeData, setResumeData] = useState(() => {
    const saved = storage.load();
    return saved || SAMPLE_RESUMES.softwareEngineer.data;
  });

  // Modal States
  const [isAtsModalOpen, setIsAtsModalOpen] = useState(false);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isSectionManagerOpen, setIsSectionManagerOpen] = useState(false);

  // ATS Feedback State
  const [atsFeedback, setAtsFeedback] = useState(null);
  const [isAtsLoading, setIsAtsLoading] = useState(false);

  // Auto-save to localStorage whenever resumeData changes
  useEffect(() => {
    storage.save(resumeData);
  }, [resumeData]);

  // Run ATS validation
  const runAtsValidation = useCallback(async (data) => {
    try {
      setIsAtsLoading(true);
      const res = await apiService.validateResume(data);
      setAtsFeedback(res);
    } catch {
      // Fallback local ATS scoring if backend is offline
      const name = data?.personalInfo?.fullName;
      const email = data?.personalInfo?.email;
      const summary = data?.personalInfo?.summary;
      const exps = data?.experiences || [];
      const skills = data?.skills || [];
      let score = 0;
      const passed = [];
      const improvements = [];

      if (name) { score += 15; passed.push('Full name provided'); } else improvements.push('Add your full name');
      if (email && email.includes('@')) { score += 10; passed.push('Contact email included'); } else improvements.push('Add a valid contact email');
      if (summary && summary.length > 40) { score += 20; passed.push('Professional summary included'); } else improvements.push('Add a strong career summary');
      if (exps.length > 0) { score += 25; passed.push(`${exps.length} experience entries`); } else improvements.push('Add at least one work experience');
      if (skills.length > 0) { score += 15; passed.push('Skills section populated'); } else improvements.push('Add core technical skills');
      if (data?.educations?.length > 0) { score += 15; passed.push('Education listed'); }

      setAtsFeedback({
        score: Math.min(100, score),
        status: score >= 80 ? 'Excellent' : (score >= 60 ? 'Good' : 'Needs Work'),
        passedChecks: passed,
        improvements: improvements,
        wordCount: 380,
        estimatedPages: 1
      });
    } finally {
      setIsAtsLoading(false);
    }
  }, []);

  // Initial validation on mount
  useEffect(() => {
    runAtsValidation(resumeData);
  }, []);

  // Update Config
  const handleUpdateConfig = (newConfig) => {
    setResumeData((prev) => ({
      ...prev,
      config: newConfig
    }));
  };

  // Reset to empty resume
  const handleResetResume = () => {
    if (window.confirm('Are you sure you want to reset and start with a blank resume?')) {
      setResumeData(DEFAULT_RESUME_DATA);
      storage.clear();
    }
  };

  // Load sample resume
  const handleSelectSample = (sampleData) => {
    setResumeData(sampleData);
    runAtsValidation(sampleData);
  };

  // Import JSON
  const handleImportData = (importedData) => {
    if (importedData && typeof importedData === 'object') {
      setResumeData(importedData);
      runAtsValidation(importedData);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Navbar */}
      <Navbar
        onOpenSampleModal={() => setIsSampleModalOpen(true)}
        onOpenAtsModal={() => {
          runAtsValidation(resumeData);
          setIsAtsModalOpen(true);
        }}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenImportModal={() => setIsImportModalOpen(true)}
        onOpenSectionManager={() => setIsSectionManagerOpen(true)}
        onResetResume={handleResetResume}
        atsScore={atsFeedback?.score || 85}
      />

      {/* Customization Toolbar (Templates, Palette, Font, Spacing) */}
      <Toolbar
        config={resumeData.config || {}}
        onChangeConfig={handleUpdateConfig}
      />

      {/* Main Workspace (Editor on Left, Live A4 Preview on Right) */}
      <main className="app-main">
        <EditorContainer
          resumeData={resumeData}
          onChangeResumeData={setResumeData}
        />
        <ResumePreview
          resumeData={resumeData}
          onOpenExportModal={() => setIsExportModalOpen(true)}
        />
      </main>

      {/* Modals */}
      <AtsScoreModal
        isOpen={isAtsModalOpen}
        onClose={() => setIsAtsModalOpen(false)}
        feedback={atsFeedback}
        isLoading={isAtsLoading}
        onRevalidate={() => runAtsValidation(resumeData)}
      />

      <SampleDataModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
        onSelectSample={handleSelectSample}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        resumeData={resumeData}
      />

      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportData={handleImportData}
      />

      <SectionManagerModal
        isOpen={isSectionManagerOpen}
        onClose={() => setIsSectionManagerOpen(false)}
        config={resumeData.config}
        onChangeConfig={handleUpdateConfig}
      />
    </div>
  );
}
