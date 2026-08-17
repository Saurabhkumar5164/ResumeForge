import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../Common/SocialIcons';

export default function CreativeTemplate({ data }) {
  const { personalInfo = {}, experiences = [], educations = [], skills = [], projects = [], certifications = [], languages = [], customSections = [], config = {} } = data;
  const isVisible = (key) => config?.visibleSections?.[key] !== false;

  return (
    <div className="template-creative">
      {/* Left Sidebar */}
      <div className="creative-sidebar">
        <div style={{ marginBottom: 18 }}>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: config.themeColor || '#0f766e', lineHeight: 1.15, margin: 0 }}>
            {personalInfo.fullName || 'Your Full Name'}
          </h1>
          {personalInfo.jobTitle && (
            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569', marginTop: 4 }}>
              {personalInfo.jobTitle}
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div style={{ marginBottom: 16 }}>
          <div className="resume-section-title" style={{ fontSize: '0.8125rem' }}>Contact</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.775rem', color: '#475569' }}>
            {personalInfo.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Mail size={12} style={{ color: config.themeColor, flexShrink: 0 }} />
                <span style={{ wordBreak: 'break-all' }}>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Phone size={12} style={{ color: config.themeColor, flexShrink: 0 }} />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={12} style={{ color: config.themeColor, flexShrink: 0 }} />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Globe size={12} style={{ color: config.themeColor, flexShrink: 0 }} />
                <span style={{ wordBreak: 'break-all' }}>{personalInfo.website}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <LinkedinIcon size={12} color={config.themeColor} />
                <span style={{ wordBreak: 'break-all' }}>{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.github && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <GithubIcon size={12} color={config.themeColor} />
                <span style={{ wordBreak: 'break-all' }}>{personalInfo.github}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && isVisible('skills') && (
          <div style={{ marginBottom: 16 }}>
            <div className="resume-section-title" style={{ fontSize: '0.8125rem' }}>Skills</div>
            {skills.map((skill, idx) => (
              <div key={skill.id || idx} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: '0.775rem', fontWeight: 700, color: '#1e293b', marginBottom: 2 }}>
                  {skill.category}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                  {(skill.items || []).map((item, iIdx) => (
                    <span key={iIdx} className="resume-tag" style={{ fontSize: '0.725rem', padding: '1px 5px' }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {educations.length > 0 && isVisible('education') && (
          <div style={{ marginBottom: 16 }}>
            <div className="resume-section-title" style={{ fontSize: '0.8125rem' }}>Education</div>
            {educations.map((edu, idx) => (
              <div key={edu.id || idx} style={{ marginBottom: 8, fontSize: '0.775rem' }}>
                <div style={{ fontWeight: 700, color: '#1e293b' }}>{edu.degree}</div>
                {edu.fieldOfStudy && <div style={{ color: '#475569' }}>{edu.fieldOfStudy}</div>}
                <div style={{ color: '#64748b' }}>{edu.institution}</div>
                <div style={{ color: '#94a3b8', fontSize: '0.725rem' }}>{edu.endDate}</div>
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && isVisible('languages') && (
          <div style={{ marginBottom: 16 }}>
            <div className="resume-section-title" style={{ fontSize: '0.8125rem' }}>Languages</div>
            {languages.map((l, idx) => (
              <div key={l.id || idx} style={{ fontSize: '0.75rem', marginBottom: 2, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{l.name}</span>
                <span style={{ color: '#64748b' }}>{l.proficiency}</span>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && isVisible('certifications') && (
          <div>
            <div className="resume-section-title" style={{ fontSize: '0.8125rem' }}>Certifications</div>
            {certifications.map((c, idx) => (
              <div key={c.id || idx} style={{ fontSize: '0.75rem', marginBottom: 4 }}>
                <div style={{ fontWeight: 600 }}>{c.name}</div>
                <div style={{ color: '#64748b' }}>{c.issuer} ({c.issueDate})</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Main Column */}
      <div className="creative-main">
        {/* Summary */}
        {personalInfo.summary && isVisible('summary') && (
          <div className="resume-section">
            <div className="resume-section-title">Profile</div>
            <p style={{ fontSize: '0.875rem', color: '#334151', lineHeight: 1.45 }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && isVisible('experience') && (
          <div className="resume-section">
            <div className="resume-section-title">Experience</div>
            {experiences.map((exp, idx) => (
              <div key={exp.id || idx} style={{ marginBottom: 10 }}>
                <div className="resume-item-row">
                  <div>
                    <span className="resume-item-title">{exp.position}</span>
                    {exp.company && <span className="resume-item-subtitle"> &bull; {exp.company}</span>}
                  </div>
                  <div className="resume-item-date">
                    {exp.startDate} {exp.startDate || exp.endDate ? '–' : ''} {exp.current ? 'Present' : exp.endDate}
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
            <div className="resume-section-title">Projects</div>
            {projects.map((prj, idx) => (
              <div key={prj.id || idx} style={{ marginBottom: 8 }}>
                <div className="resume-item-row">
                  <div>
                    <span className="resume-item-title">{prj.title}</span>
                    {prj.technologies && (
                      <span style={{ fontSize: '0.775rem', color: '#64748b', marginLeft: 4 }}>
                        ({prj.technologies})
                      </span>
                    )}
                  </div>
                  <div className="resume-item-date">{prj.liveLink || prj.startDate || ''}</div>
                </div>
                {prj.subtitle && <div style={{ fontSize: '0.8125rem', color: '#475569' }}>{prj.subtitle}</div>}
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
    </div>
  );
}
