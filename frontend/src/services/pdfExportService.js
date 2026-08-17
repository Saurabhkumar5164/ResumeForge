import html2pdf from 'html2pdf.js';

export const pdfExportService = {
  /**
   * Export resume as PDF directly in browser using html2pdf
   */
  async exportWithHtml2Pdf(elementId, fullName) {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`);
    }

    const filename = fullName
      ? `${fullName.trim().replace(/[^a-zA-Z0-9_-]/g, '_')}_Resume.pdf`
      : 'Resume.pdf';

    const opt = {
      margin: [10, 10, 10, 10], // top, left, bottom, right mm
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    return html2pdf().set(opt).from(element).save();
  },

  /**
   * Trigger browser native print dialog formatted for A4
   */
  triggerPrint() {
    window.print();
  }
};
