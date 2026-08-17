import React from 'react';
import { Terminal, ExternalLink, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../Common/SocialIcons';

export default function TechTemplate({ data }) {
  const { personalInfo = {}, experiences = [], educations = [], skills = [], projects = [], certifications = [], languages = [], customSections = [], config = {} } = data;
  const isVisible = (key) => config?.visibleSections?.[key] !== false;

  return (
    <div className="template-tech">
      {/* Header */}
      <div style={{ borderBottom: `2px solid ${config.themeColor || '#4f46e5'}`, paddingBottom: 12, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Terminal size={22} style={{ color: config.themeColor || '#4f46e5' }} />
          <h1 className="name" style={{ margin: 0 }}>{personalInfo.fullName || 'Your Full Name'}</h1>
        </div>
        {personalInfo.jobTitle && <div className="job-title" style={{ marginTop: 2 }}>{personalInfo.jobTitle}</div>}

        <div className="resume-contact-bar" style={{ marginTop: 6, fontFamily: 'monospace', fontSize: '0.785rem' }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>&bull; {personalInfo.phone}</span>}
          {personalInfo.location && <span>&bull; {personalInfo.location}</span>}
          {personalInfo.github && <span>&bull; {personalInfo.github}</span>}
          {personalInfo.linkedin && <span>&bull; {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>&bull; {personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && isVisible('summary') && (
        <div className="resume-section">
          <div className="resume-section-title">// About / Summary</div>
          <p style={{ fontSize: '0.875rem', color: '#334151', lineHeight: 1.45 }}>
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Skills / Tech Stack Highlights */}
      {skills.length > 0 && isVisible('skills') && (
        <div className="resume-section">
          <div className="resume-section-title">// Technical Skills</div>
          {skills.map((skill, idx) => (
            <div key={skill.id || idx} style={{ marginBottom: 6 }}>
              <strong style={{ fontSize: '0.825rem', color: '#1e293b' }}>{skill.category}: </strong>
              <div style={{ display: 'inline' }}>
                {(skill.items || []).map((it, iIdx) => (
                  <span key={iIdx} className="tech-badge">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      {experiences.length > 0 && isVisible('experience') && (
        <div className="resume-section">
          <div className="resume-section-title">// Work Experience</div>
          {experiences.map((exp, idx) => (
            <div key={exp.id || idx} style={{ marginBottom: 10 }}>
              <div className="resume-item-row">
                <div>
                  <span style={{ fontWeight: 700, fontSize: '0.925rem' }}>{exp.position}</span>
                  {exp.company && <span style={{ color: '#475569' }}> @ <strong>{exp.company}</strong></span>}
                </div>
                <div className="resume-item-date" style={{ fontFamily: 'monospace' }}>
                  [{exp.startDate} - {exp.current ? 'Present' : exp.endDate}]
                </div>
              </div>
              {exp.highlights?.length > 0 && (
                <ul className="resume-bullets">
                  {exp.highlights.filter(Boolean).map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && isVisible('projects') && (
        <div className="resume-section">
          <div className="resume-section-title">// Projects &amp; Open Source</div>
          {projects.map((prj, idx) => (
            <div key={prj.id || idx} style={{ marginBottom: 8 }}>
              <div className="resume-item-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: '0.925rem' }}>{prj.title}</span>
                  {prj.githubLink && (
                    <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Github size={11} /> {prj.githubLink}
                    </span>
                  )}
                </div>
                <div className="resume-item-date" style={{ fontFamily: 'monospace' }}>
                  {prj.startDate || ''}
                </div>
              </div>
              {prj.technologies && (
                <div style={{ margin: '2px 0 4px' }}>
                  {prj.technologies.split(',').map((t, tIdx) => (
                    <span key={tIdx} className="tech-badge" style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe', color: '#1e40af' }}>
                      {t.trim()}
                    </span>
                  ))}
                </div>
              )}
              {prj.highlights?.length > 0 && (
                <ul className="resume-bullets">
                  {prj.highlights.filter(Boolean).map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {educations.length > 0 && isVisible('education') && (
        <div className="resume-section">
          <div className="resume-section-title">// Education</div>
          {educations.map((edu, idx) => (
            <div key={edu.id || idx} style={{ marginBottom: 6 }}>
              <div className="resume-item-row">
                <div>
                  <span style={{ fontWeight: 700 }}>{edu.degree}</span>
                  {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                  {edu.institution && <span style={{ color: '#475569' }}> &bull; {edu.institution}</span>}
                </div>
                <div className="resume-item-date" style={{ fontFamily: 'monospace' }}>
                  [{edu.startDate} - {edu.endDate}]
                </div>
              </div>
              {edu.gpa && <div style={{ fontSize: '0.8125rem', color: '#64748b' }}>GPA: {edu.gpa}</div>}
              {edu.description && <div style={{ fontSize: '0.8125rem', color: '#475569' }}>{edu.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications & Languages */}
      {(certifications.length > 0 || languages.length > 0) && (
        <div className="resume-section">
          <div className="resume-section-title">// Certs &amp; Languages</div>
          {certifications.length > 0 && isVisible('certifications') && (
            <div style={{ fontSize: '0.85rem', marginBottom: 4 }}>
              <strong>Certifications: </strong>
              {certifications.map((c) => `${c.name} [${c.issuer}]`).join('; ')}
            </div>
          )}
          {languages.length > 0 && isVisible('languages') && (
            <div style={{ fontSize: '0.85rem' }}>
              <strong>Languages: </strong>
              {languages.map((l) => `${l.name} (${l.proficiency})`).join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Custom Sections */}
      {customSections.length > 0 && isVisible('customSections') && (
        customSections.map((cs, idx) => (
          <div key={cs.id || idx} className="resume-section">
            <div className="resume-section-title">// {cs.title}</div>
            {(cs.items || []).map((it, iIdx) => (
              <div key={it.id || iIdx} style={{ marginBottom: 4 }}>
                <div className="resume-item-row">
                  <span style={{ fontWeight: 700 }}>{it.title}</span>
                  {it.date && <div className="resume-item-date">{it.date}</div>}
                </div>
                {it.description && <div style={{ fontSize: '0.8125rem', color: '#475569' }}>{it.description}</div>}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
