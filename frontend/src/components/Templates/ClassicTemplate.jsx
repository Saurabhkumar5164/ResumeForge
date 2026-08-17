import React from 'react';

export default function ClassicTemplate({ data }) {
  const { personalInfo = {}, experiences = [], educations = [], skills = [], projects = [], certifications = [], languages = [], customSections = [], config = {} } = data;
  const isVisible = (key) => config?.visibleSections?.[key] !== false;

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.website,
    personalInfo.linkedin,
    personalInfo.github
  ].filter(Boolean);

  return (
    <div className="template-classic">
      {/* Centered Header */}
      <div className="resume-header">
        <div className="name">{personalInfo.fullName || 'Your Full Name'}</div>
        {personalInfo.jobTitle && <div className="job-title">{personalInfo.jobTitle}</div>}
        {contactItems.length > 0 && (
          <div className="resume-contact-bar" style={{ marginTop: 6, fontSize: '0.85rem' }}>
            {contactItems.join('  |  ')}
          </div>
        )}
      </div>

      {/* Summary */}
      {personalInfo.summary && isVisible('summary') && (
        <div className="resume-section">
          <div className="resume-section-title">Professional Summary</div>
          <p style={{ fontSize: '0.875rem', textAlign: 'justify', color: '#1f2937', lineHeight: 1.5 }}>
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experiences.length > 0 && isVisible('experience') && (
        <div className="resume-section">
          <div className="resume-section-title">Professional Experience</div>
          {experiences.map((exp, idx) => (
            <div key={exp.id || idx} style={{ marginBottom: 10 }}>
              <div className="resume-item-row">
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>{exp.position}</strong>
                  {exp.company && <span>, <em>{exp.company}</em></span>}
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
          <div className="resume-section-title">Notable Projects</div>
          {projects.map((prj, idx) => (
            <div key={prj.id || idx} style={{ marginBottom: 8 }}>
              <div className="resume-item-row">
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>{prj.title}</strong>
                  {prj.technologies && <span> ({prj.technologies})</span>}
                </div>
                <div className="resume-item-date">
                  {prj.liveLink || prj.startDate || ''}
                </div>
              </div>
              {prj.subtitle && <div style={{ fontSize: '0.8125rem', fontStyle: 'italic', marginBottom: 2 }}>{prj.subtitle}</div>}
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
          <div className="resume-section-title">Core Competencies</div>
          {skills.map((skill, idx) => (
            <div key={skill.id || idx} style={{ marginBottom: 4, fontSize: '0.875rem' }}>
              <strong>{skill.category}: </strong>
              <span>{(skill.items || []).join('  •  ')}</span>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {educations.length > 0 && isVisible('education') && (
        <div className="resume-section">
          <div className="resume-section-title">Education &amp; Credentials</div>
          {educations.map((edu, idx) => (
            <div key={edu.id || idx} style={{ marginBottom: 6 }}>
              <div className="resume-item-row">
                <div>
                  <strong>{edu.degree}</strong>
                  {edu.fieldOfStudy && <span> in {edu.fieldOfStudy}</span>}
                  {edu.institution && <span>, <em>{edu.institution}</em></span>}
                </div>
                <div className="resume-item-date">
                  {edu.startDate} {edu.startDate || edu.endDate ? '–' : ''} {edu.endDate}
                  {edu.location && ` | ${edu.location}`}
                </div>
              </div>
              {edu.gpa && <div style={{ fontSize: '0.8125rem' }}>GPA: {edu.gpa}</div>}
              {edu.description && <div style={{ fontSize: '0.8125rem', color: '#4b5563' }}>{edu.description}</div>}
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
              {cert.issueDate && <span> ({cert.issueDate})</span>}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && isVisible('languages') && (
        <div className="resume-section">
          <div className="resume-section-title">Languages</div>
          <div style={{ fontSize: '0.875rem', textAlign: 'center' }}>
            {languages.map((l) => `${l.name} (${l.proficiency})`).join('  |  ')}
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
                    <strong>{it.title}</strong>
                    {it.subtitle && <span>, <em>{it.subtitle}</em></span>}
                  </div>
                  {it.date && <div className="resume-item-date">{it.date}</div>}
                </div>
                {it.description && <div style={{ fontSize: '0.8125rem' }}>{it.description}</div>}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
