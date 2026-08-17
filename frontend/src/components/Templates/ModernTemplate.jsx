import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../Common/SocialIcons';

export default function ModernTemplate({ data }) {
  const { personalInfo = {}, experiences = [], educations = [], skills = [], projects = [], certifications = [], languages = [], customSections = [], config = {} } = data;
  const isVisible = (key) => config?.visibleSections?.[key] !== false;

  return (
    <div className="template-modern">
      {/* Header */}
      <div style={{ borderBottom: `2.5px solid ${config.themeColor || '#1e40af'}`, paddingBottom: 12, marginBottom: 16 }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: config.themeColor || '#1e40af', letterSpacing: '-0.3px', margin: 0 }}>
          {personalInfo.fullName || 'Your Full Name'}
        </h1>
        {personalInfo.jobTitle && (
          <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#475569', marginTop: 3 }}>
            {personalInfo.jobTitle}
          </div>
        )}

        <div className="resume-contact-bar">
          {personalInfo.email && (
            <span className="resume-contact-item">
              <Mail size={12} style={{ color: config.themeColor }} /> {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="resume-contact-item">
              <Phone size={12} style={{ color: config.themeColor }} /> {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="resume-contact-item">
              <MapPin size={12} style={{ color: config.themeColor }} /> {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="resume-contact-item">
              <Globe size={12} style={{ color: config.themeColor }} /> {personalInfo.website}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="resume-contact-item">
              <LinkedinIcon size={12} color={config.themeColor} /> {personalInfo.linkedin}
            </span>
          )}
          {personalInfo.github && (
            <span className="resume-contact-item">
              <GithubIcon size={12} color={config.themeColor} /> {personalInfo.github}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && isVisible('summary') && (
        <div className="resume-section">
          <div className="resume-section-title">Professional Summary</div>
          <p style={{ fontSize: '0.875rem', color: '#334151', lineHeight: 1.45 }}>
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experiences.length > 0 && isVisible('experience') && (
        <div className="resume-section">
          <div className="resume-section-title">Work Experience</div>
          {experiences.map((exp, idx) => (
            <div key={exp.id || idx} style={{ marginBottom: 10 }}>
              <div className="resume-item-row">
                <div>
                  <span className="resume-item-title">{exp.position}</span>
                  {exp.company && <span className="resume-item-subtitle"> &bull; {exp.company}</span>}
                </div>
                <div className="resume-item-date">
                  {exp.startDate} {exp.startDate || exp.endDate ? '–' : ''} {exp.current ? 'Present' : exp.endDate}
                  {exp.location && ` | ${exp.location}`}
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
          <div className="resume-section-title">Key Projects</div>
          {projects.map((prj, idx) => (
            <div key={prj.id || idx} style={{ marginBottom: 8 }}>
              <div className="resume-item-row">
                <div>
                  <span className="resume-item-title">{prj.title}</span>
                  {prj.technologies && (
                    <span style={{ fontSize: '0.8125rem', color: '#64748b', marginLeft: 6 }}>
                      ({prj.technologies})
                    </span>
                  )}
                </div>
                <div className="resume-item-date">
                  {prj.liveLink || prj.githubLink || prj.startDate || ''}
                </div>
              </div>
              {prj.subtitle && (
                <div style={{ fontSize: '0.8125rem', fontStyle: 'italic', color: '#475569', marginBottom: 2 }}>
                  {prj.subtitle}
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

      {/* Skills */}
      {skills.length > 0 && isVisible('skills') && (
        <div className="resume-section">
          <div className="resume-section-title">Skills &amp; Competencies</div>
          {skills.map((skill, idx) => (
            <div key={skill.id || idx} style={{ marginBottom: 4, fontSize: '0.875rem' }}>
              <strong>{skill.category}: </strong>
              <span>{(skill.items || []).join(', ')}</span>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {educations.length > 0 && isVisible('education') && (
        <div className="resume-section">
          <div className="resume-section-title">Education</div>
          {educations.map((edu, idx) => (
            <div key={edu.id || idx} style={{ marginBottom: 6 }}>
              <div className="resume-item-row">
                <div>
                  <span className="resume-item-title">{edu.degree}</span>
                  {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                  {edu.institution && <span className="resume-item-subtitle"> &bull; {edu.institution}</span>}
                </div>
                <div className="resume-item-date">
                  {edu.startDate} {edu.startDate || edu.endDate ? '–' : ''} {edu.endDate}
                  {edu.location && ` | ${edu.location}`}
                </div>
              </div>
              {edu.gpa && <div style={{ fontSize: '0.8125rem', color: '#64748b' }}>GPA: {edu.gpa}</div>}
              {edu.description && <div style={{ fontSize: '0.8125rem', color: '#475569' }}>{edu.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && isVisible('certifications') && (
        <div className="resume-section">
          <div className="resume-section-title">Certifications</div>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} style={{ fontSize: '0.875rem', marginBottom: 3 }}>
              <strong>{cert.name}</strong>
              {cert.issuer && ` — ${cert.issuer}`}
              {cert.issueDate && <span style={{ color: '#64748b' }}> ({cert.issueDate})</span>}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && isVisible('languages') && (
        <div className="resume-section">
          <div className="resume-section-title">Languages</div>
          <div style={{ fontSize: '0.875rem' }}>
            {languages.map((l) => `${l.name} (${l.proficiency})`).join('  •  ')}
          </div>
        </div>
      )}

      {/* Custom Sections */}
      {customSections.length > 0 && isVisible('customSections') && (
        customSections.map((cs, idx) => (
          <div key={cs.id || idx} className="resume-section">
            <div className="resume-section-title">{cs.title}</div>
            {(cs.items || []).map((it, iIdx) => (
              <div key={it.id || iIdx} style={{ marginBottom: 4 }}>
                <div className="resume-item-row">
                  <div>
                    <span className="resume-item-title">{it.title}</span>
                    {it.subtitle && <span className="resume-item-subtitle"> &bull; {it.subtitle}</span>}
                  </div>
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
