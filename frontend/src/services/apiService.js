const API_BASE_URL = 'http://localhost:8080/api/resume';

export const apiService = {
  /**
   * Check if backend is available
   */
  async checkBackendHealth() {
    try {
      const res = await fetch(`${API_BASE_URL}/health`, { method: 'GET' });
      return res.ok;
    } catch {
      return false;
    }
  },

  /**
   * Fetch sample resume from backend
   */
  async getSampleResume() {
    const response = await fetch(`${API_BASE_URL}/sample`);
    if (!response.ok) throw new Error('Failed to fetch sample resume');
    return await response.json();
  },

  /**
   * Fetch available template metadata from backend
   */
  async getTemplates() {
    const response = await fetch(`${API_BASE_URL}/templates`);
    if (!response.ok) throw new Error('Failed to fetch templates');
    return await response.json();
  },

  /**
   * Validate resume for ATS score & feedback via backend
   */
  async validateResume(resumeData) {
    const response = await fetch(`${API_BASE_URL}/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resumeData),
    });
    if (!response.ok) throw new Error('Failed to validate resume');
    return await response.json();
  },

  /**
   * Request high-res PDF generation from Spring Boot backend
   */
  async downloadPdfFromBackend(resumeData) {
    const response = await fetch(`${API_BASE_URL}/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resumeData),
    });

    if (!response.ok) {
      throw new Error('Backend failed to generate PDF');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    const name = resumeData?.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName.replace(/[^a-zA-Z0-9_-]/g, '_')}_Resume.pdf`
      : 'Resume.pdf';
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
};
