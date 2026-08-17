import React from 'react';
import { User, Mail, Phone, MapPin, Globe, Briefcase } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../Common/SocialIcons';

export default function PersonalInfoEditor({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  return (
    <div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            <span><User size={13} style={{ display: 'inline', marginRight: 4 }} /> Full Name *</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Alex Morgan"
            value={data.fullName || ''}
            onChange={(e) => handleChange('fullName', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <span><Briefcase size={13} style={{ display: 'inline', marginRight: 4 }} /> Job Title *</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Senior Software Engineer"
            value={data.jobTitle || ''}
            onChange={(e) => handleChange('jobTitle', e.target.value)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            <span><Mail size={13} style={{ display: 'inline', marginRight: 4 }} /> Email *</span>
          </label>
          <input
            type="email"
            className="form-input"
            placeholder="e.g. alex.morgan@example.com"
            value={data.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <span><Phone size={13} style={{ display: 'inline', marginRight: 4 }} /> Phone Number</span>
          </label>
          <input
            type="tel"
            className="form-input"
            placeholder="e.g. +1 (555) 234-5678"
            value={data.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            <span><MapPin size={13} style={{ display: 'inline', marginRight: 4 }} /> Location</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. San Francisco, CA"
            value={data.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <span><Globe size={13} style={{ display: 'inline', marginRight: 4 }} /> Portfolio / Website</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. alexmorgan.dev"
            value={data.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            <span><LinkedinIcon size={13} style={{ display: 'inline', marginRight: 4 }} /> LinkedIn URL</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. linkedin.com/in/alexmorgan"
            value={data.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <span><GithubIcon size={13} style={{ display: 'inline', marginRight: 4 }} /> GitHub / Dribbble URL</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. github.com/alexmorgan"
            value={data.github || ''}
            onChange={(e) => handleChange('github', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
