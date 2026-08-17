import React from 'react';

export default function MinimalistTemplate({ data }) {
  const { personalInfo = {}, experiences = [], educations = [], skills = [], projects = [], certifications = [], languages = [], customSections = [], config = {} } = data;
  const isVisible = (key) => config?.visibleSections?.[key] !== false;

  const contactList = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.website,
    personalInfo.linkedin,
    personalInfo.github
  ].filter(Boolean);

  return (
    <div className="template-minimalist">
      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <h1 className="name">{personalInfo.fullName || 'Your Full Name'}</h1>
        {personalInfo.jobTitle && <div className="job-title">{personalInfo.jobTitle}</div>}
        {contactList.length > 0 && (
          <div style={{ marginTop: 6, fontSize: '0.8125rem', color: '#64748b' }}>
            {contactList.join('  /  ')}
          </div>
        )}
      </div>

      {/* Summary */}
      {personalInfo.summary && isVisible('summary') && (
        <div className="resume-section">
          <div className="resume-section-title">Overview</div>
          <p style={{ fontSize: '0.875rem', color: '#334151', lineHeight: 1.5 }}>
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
                  <span style={{ fontWeight: 700, fontSize: '0.925rem' }}>{exp.position}</span>
                  {exp.company && <span style={{ color: '#475569' }}> &bull; {exp.company}</span>}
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
                  <span style={{ fontWeight: 700, fontSize: '0.925rem' }}>{prj.title}</span>
                  {prj.technologies && <span style={{ fontSize: '0.8rem', color: '#64748b' }}> — {prj.technologies}</span>}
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

      {/* Skills */}
      {skills.length > 0 && isVisible('skills') && (
        <div className="resume-section">
          <div className="resume-section-title">Skills</div>
          {skills.map((skill, idx) => (
            <div key={skill.id || idx} style={{ marginBottom: 4, fontSize: '0.85rem' }}>
              <strong style={{ color: '#111827' }}>{skill.category}: </strong>
              <span style={{ color: '#374151' }}>{(skill.items || []).join(', ')}</span>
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
                  <span style={{ fontWeight: 700, fontSize: '0.925rem' }}>{edu.degree}</span>
                  {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                  {edu.institution && <span style={{ color: '#475569' }}> &bull; {edu.institution}</span>}
                </div>
                <div className="resume-item-date">
                  {edu.startDate} {edu.startDate || edu.endDate ? '–' : ''} {edu.endDate}
                </div>
              </div>
              {edu.gpa && <div style={{ fontSize: '0.8125rem', color: '#64748b' }}>GPA: {edu.gpa}</div>}
              {edu.description && <div style={{ fontSize: '0.8125rem', color: '#475569' }}>{edu.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications & Languages */}
      {((certifications.length > 0 && isVisible('certifications')) || (languages.length > 0 && isVisible('languages'))) && (
        <div className="resume-section">
          <div className="resume-section-title">Additional Info</div>
          {certifications.length > 0 && isVisible('certifications') && (
            <div style={{ fontSize: '0.85rem', marginBottom: 4 }}>
              <strong>Certifications: </strong>
              {certifications.map((c) => `${c.name} (${c.issuer})`).join('; ')}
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
            <div className="resume-section-title">{cs.title}</div>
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
