import React from 'react';
import { TEMPLATES, COLOR_PALETTES, FONT_OPTIONS } from '../data/initialState';
import { Palette, Type, Sliders, LayoutTemplate } from 'lucide-react';

export default function Toolbar({ config, onChangeConfig }) {
  const handleTemplateChange = (templateId) => {
    onChangeConfig({ ...config, templateId });
  };

  const handleColorChange = (colorHex) => {
    onChangeConfig({ ...config, themeColor: colorHex });
  };

  const handleFontChange = (e) => {
    onChangeConfig({ ...config, fontFamily: e.target.value });
  };

  const handleSpacingChange = (spacing) => {
    onChangeConfig({ ...config, spacing });
  };

  return (
    <div className="customizer-bar">
      {/* 5 Templates Switcher */}
      <div className="customizer-group">
        <span className="customizer-label">
          <LayoutTemplate size={12} style={{ display: 'inline', marginRight: 4 }} />
          Templates:
        </span>
        {TEMPLATES.map((tmpl) => {
          const isActive = config.templateId === tmpl.id;
          return (
            <button
              key={tmpl.id}
              className={`template-pill ${isActive ? 'active' : ''}`}
              onClick={() => handleTemplateChange(tmpl.id)}
              title={tmpl.description}
            >
              <span>{tmpl.name}</span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Color Palette Swatches */}
        <div className="customizer-group">
          <span className="customizer-label">
            <Palette size={12} style={{ display: 'inline', marginRight: 4 }} />
            Theme:
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {COLOR_PALETTES.map((color) => {
              const isSelected = config.themeColor === color.primary;
              return (
                <button
                  key={color.id}
                  className={`color-swatch ${isSelected ? 'active' : ''}`}
                  style={{ backgroundColor: color.primary }}
                  onClick={() => handleColorChange(color.primary)}
                  title={color.name}
                  type="button"
                />
              );
            })}
            <input
              type="color"
              value={config.themeColor || '#1e40af'}
              onChange={(e) => handleColorChange(e.target.value)}
              title="Custom Hex Color"
              style={{
                width: 24,
                height: 24,
                padding: 0,
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                background: 'none'
              }}
            />
          </div>
        </div>

        {/* Font Family Dropdown */}
        <div className="customizer-group">
          <span className="customizer-label">
            <Type size={12} style={{ display: 'inline', marginRight: 4 }} />
            Font:
          </span>
          <select
            className="form-select"
            value={config.fontFamily || 'Inter'}
            onChange={handleFontChange}
            style={{ width: 'auto', padding: '4px 8px', fontSize: '0.8125rem' }}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        {/* Spacing / Density */}
        <div className="customizer-group">
          <span className="customizer-label">
            <Sliders size={12} style={{ display: 'inline', marginRight: 4 }} />
            Density:
          </span>
          <div style={{ display: 'flex', gap: 4 }}>
            {['compact', 'normal', 'spacious'].map((density) => (
              <button
                key={density}
                type="button"
                className={`btn btn-sm ${config.spacing === density ? 'btn-primary' : 'btn-secondary'}`}
                style={{ textTransform: 'capitalize', padding: '3px 8px' }}
                onClick={() => handleSpacingChange(density)}
              >
                {density}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
