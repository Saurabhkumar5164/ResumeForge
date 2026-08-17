import React, { useState } from 'react';
import { 
  User, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  FolderGit2, 
  Award, 
  Languages, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  EyeOff 
} from 'lucide-react';

import PersonalInfoEditor from './PersonalInfoEditor';
import SummaryEditor from './SummaryEditor';
import ExperienceEditor from './ExperienceEditor';
import EducationEditor from './EducationEditor';
import SkillsEditor from './SkillsEditor';
import ProjectsEditor from './ProjectsEditor';
import CertificationsEditor from './CertificationsEditor';
import LanguagesEditor from './LanguagesEditor';
import CustomSectionEditor from './CustomSectionEditor';

export default function EditorContainer({ resumeData, onChangeResumeData }) {
  const [openSections, setOpenSections] = useState({
    personalInfo: true,
    summary: true,
    experience: true,
    skills: true,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isVisible = (key) => {
    return resumeData.config?.visibleSections?.[key] !== false;
  };

  const toggleVisibility = (key, e) => {
    e.stopPropagation();
    const currentVis = isVisible(key);
    onChangeResumeData({
      ...resumeData,
      config: {
        ...resumeData.config,
        visibleSections: {
          ...(resumeData.config?.visibleSections || {}),
          [key]: !currentVis
        }
      }
    });
  };

  const sections = [
    {
      id: 'personalInfo',
      title: 'Personal Information',
      icon: <User size={17} />,
      count: resumeData.personalInfo?.fullName ? 1 : 0,
      render: () => (
        <PersonalInfoEditor
          data={resumeData.personalInfo || {}}
          onChange={(pi) => onChangeResumeData({ ...resumeData, personalInfo: pi })}
        />
      )
    },
    {
      id: 'summary',
      title: 'Professional Summary',
      icon: <FileText size={17} />,
      count: resumeData.personalInfo?.summary ? 1 : 0,
      render: () => (
        <SummaryEditor
          summary={resumeData.personalInfo?.summary || ''}
          onChange={(summary) =>
            onChangeResumeData({
              ...resumeData,
              personalInfo: { ...(resumeData.personalInfo || {}), summary }
            })
          }
        />
      )
    },
    {
      id: 'experience',
      title: 'Work Experience',
      icon: <Briefcase size={17} />,
      count: resumeData.experiences?.length || 0,
      render: () => (
        <ExperienceEditor
          experiences={resumeData.experiences || []}
          onChange={(experiences) => onChangeResumeData({ ...resumeData, experiences })}
        />
      )
    },
    {
      id: 'education',
      title: 'Education',
      icon: <GraduationCap size={17} />,
      count: resumeData.educations?.length || 0,
      render: () => (
        <EducationEditor
          educations={resumeData.educations || []}
          onChange={(educations) => onChangeResumeData({ ...resumeData, educations })}
        />
      )
    },
    {
      id: 'skills',
      title: 'Skills & Competencies',
      icon: <Code2 size={17} />,
      count: (resumeData.skills || []).reduce((acc, s) => acc + (s.items?.length || 0), 0),
      render: () => (
        <SkillsEditor
          skills={resumeData.skills || []}
          onChange={(skills) => onChangeResumeData({ ...resumeData, skills })}
        />
      )
    },
    {
      id: 'projects',
      title: 'Projects & Portfolio',
      icon: <FolderGit2 size={17} />,
      count: resumeData.projects?.length || 0,
      render: () => (
        <ProjectsEditor
          projects={resumeData.projects || []}
          onChange={(projects) => onChangeResumeData({ ...resumeData, projects })}
        />
      )
    },
    {
      id: 'certifications',
      title: 'Certifications & Awards',
      icon: <Award size={17} />,
      count: resumeData.certifications?.length || 0,
      render: () => (
        <CertificationsEditor
          certifications={resumeData.certifications || []}
          onChange={(certifications) => onChangeResumeData({ ...resumeData, certifications })}
        />
      )
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: <Languages size={17} />,
      count: resumeData.languages?.length || 0,
      render: () => (
        <LanguagesEditor
          languages={resumeData.languages || []}
          onChange={(languages) => onChangeResumeData({ ...resumeData, languages })}
        />
      )
    },
    {
      id: 'customSections',
      title: 'Custom Sections',
      icon: <Layers size={17} />,
      count: resumeData.customSections?.length || 0,
      render: () => (
        <CustomSectionEditor
          customSections={resumeData.customSections || []}
          onChange={(customSections) => onChangeResumeData({ ...resumeData, customSections })}
        />
      )
    }
  ];

  return (
    <div className="editor-pane">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Resume Content
        </h2>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Changes auto-saved
        </span>
      </div>

      {sections.map((sec) => {
        const isOpen = !!openSections[sec.id];
        const visible = isVisible(sec.id);

        return (
          <div key={sec.id} className="section-card" style={{ opacity: visible ? 1 : 0.65 }}>
            <div className="section-header" onClick={() => toggleSection(sec.id)}>
              <div className="section-title-wrap">
                <span className="section-icon">{sec.icon}</span>
                <span className="section-title-text">{sec.title}</span>
                {sec.count > 0 && (
                  <span className="section-badge-count">{sec.count}</span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '3px 6px', color: visible ? '#64748b' : '#94a3b8' }}
                  onClick={(e) => toggleVisibility(sec.id, e)}
                  title={visible ? 'Hide section from resume' : 'Show section on resume'}
                >
                  {visible ? <Eye size={15} /> : <EyeOff size={15} />}
                </button>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </div>

            {isOpen && <div className="section-body">{sec.render()}</div>}
          </div>
        );
      })}
    </div>
  );
}
