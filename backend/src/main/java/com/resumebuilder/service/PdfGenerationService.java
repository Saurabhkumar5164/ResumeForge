package com.resumebuilder.service;

import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;
import com.resumebuilder.model.*;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.*;

@Service
public class PdfGenerationService {

    public byte[] generatePdf(ResumeData resume) throws Exception {
        String xhtml = buildHtml(resume);

        try (ByteArrayOutputStream os = new ByteArrayOutputStream()) {
            PdfRendererBuilder builder = new PdfRendererBuilder();
            builder.useFastMode();
            builder.withHtmlContent(xhtml, null);
            builder.toStream(os);
            builder.run();
            return os.toByteArray();
        }
    }

    private String buildHtml(ResumeData resume) {
        ResumeConfig config = resume.getConfig() != null ? resume.getConfig() : new ResumeConfig();
        String templateId = config.getTemplateId() != null ? config.getTemplateId() : "modern";
        String themeColor = config.getThemeColor() != null ? config.getThemeColor() : "#1e40af";
        String fontFamily = config.getFontFamily() != null ? config.getFontFamily() : "Helvetica, Arial, sans-serif";
        String spacing = config.getSpacing() != null ? config.getSpacing() : "normal";

        float lineHeight = "compact".equalsIgnoreCase(spacing) ? 1.25f : ("spacious".equalsIgnoreCase(spacing) ? 1.55f : 1.4f);
        String sectionMargin = "compact".equalsIgnoreCase(spacing) ? "10px" : ("spacious".equalsIgnoreCase(spacing) ? "18px" : "14px");

        PersonalInfo pi = resume.getPersonalInfo() != null ? resume.getPersonalInfo() : new PersonalInfo();

        StringBuilder sb = new StringBuilder();
        sb.append("<!DOCTYPE html>\n");
        sb.append("<html xmlns=\"http://www.w3.org/1999/xhtml\">\n<head>\n");
        sb.append("<meta charset=\"UTF-8\" />\n");
        sb.append("<title>").append(escapeXml(pi.getFullName() != null ? pi.getFullName() : "Resume")).append("</title>\n");
        sb.append("<style>\n");
        sb.append("@page { size: A4; margin: 15mm; }\n");
        sb.append("body { font-family: ").append(fontFamily).append(", 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size: 10pt; line-height: ").append(lineHeight).append("; color: #1f2937; margin: 0; padding: 0; }\n");
        sb.append("h1, h2, h3, h4, p, ul { margin: 0; padding: 0; }\n");
        sb.append(".section { margin-bottom: ").append(sectionMargin).append("; }\n");
        sb.append(".section-title { font-size: 11pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; padding-bottom: 3px; color: ").append(themeColor).append("; border-bottom: 1.5px solid ").append(themeColor).append("; }\n");
        sb.append(".item-header { display: table; width: 100%; margin-bottom: 2px; }\n");
        sb.append(".item-left { display: table-cell; text-align: left; }\n");
        sb.append(".item-right { display: table-cell; text-align: right; font-size: 9pt; color: #4b5563; white-space: nowrap; }\n");
        sb.append(".role-title { font-weight: bold; font-size: 10pt; color: #111827; }\n");
        sb.append(".company-name { font-weight: 600; color: #374151; }\n");
        sb.append(".bullets { margin: 3px 0 6px 16px; padding: 0; }\n");
        sb.append(".bullets li { margin-bottom: 2px; font-size: 9.5pt; color: #374151; }\n");
        sb.append(".tag { display: inline-block; background-color: #f3f4f6; color: #1f2937; padding: 2px 6px; border-radius: 3px; font-size: 8.5pt; margin-right: 4px; margin-bottom: 4px; }\n");
        sb.append(".contact-bar { font-size: 9pt; color: #4b5563; margin-top: 4px; }\n");
        sb.append(".contact-item { display: inline-block; margin-right: 12px; }\n");

        // Specific template style adjustments
        if ("classic".equalsIgnoreCase(templateId)) {
            sb.append(".header-center { text-align: center; margin-bottom: 12px; }\n");
            sb.append(".name { font-size: 20pt; font-weight: bold; color: #111827; letter-spacing: 0.5px; }\n");
            sb.append(".subtitle { font-size: 11pt; font-style: italic; color: ").append(themeColor).append("; margin-top: 2px; }\n");
            sb.append(".section-title { text-align: center; border-bottom: 1px solid #9ca3af; border-top: 1px solid #9ca3af; padding: 3px 0; margin-top: 10px; }\n");
        } else if ("creative".equalsIgnoreCase(templateId)) {
            sb.append(".name { font-size: 18pt; font-weight: bold; color: ").append(themeColor).append("; }\n");
            sb.append(".subtitle { font-size: 10.5pt; font-weight: 600; color: #4b5563; }\n");
            sb.append(".creative-sidebar { width: 32%; float: left; padding-right: 12px; box-sizing: border-box; }\n");
            sb.append(".creative-main { width: 68%; float: right; box-sizing: border-box; }\n");
            sb.append(".clearfix::after { content: ''; display: table; clear: both; }\n");
        } else if ("minimalist".equalsIgnoreCase(templateId)) {
            sb.append(".name { font-size: 18pt; font-weight: 800; color: #000; letter-spacing: -0.5px; }\n");
            sb.append(".subtitle { font-size: 10pt; color: #6b7280; font-weight: 500; text-transform: uppercase; letter-spacing: 1px; }\n");
            sb.append(".section-title { border-bottom: 1px solid #e5e7eb; font-size: 10pt; color: #111827; letter-spacing: 1px; }\n");
        } else if ("tech".equalsIgnoreCase(templateId)) {
            sb.append(".name { font-size: 19pt; font-weight: bold; color: ").append(themeColor).append("; }\n");
            sb.append(".subtitle { font-size: 10.5pt; font-family: monospace; color: #374151; }\n");
            sb.append(".tech-pill { display: inline-block; border: 1px solid ").append(themeColor).append("44; background-color: #f8fafc; color: #0f172a; padding: 2px 6px; border-radius: 4px; font-size: 8.5pt; margin: 2px 3px 2px 0; }\n");
        } else {
            // Modern Professional Default
            sb.append(".name { font-size: 20pt; font-weight: bold; color: ").append(themeColor).append("; }\n");
            sb.append(".subtitle { font-size: 11pt; font-weight: 600; color: #4b5563; margin-top: 2px; }\n");
        }

        sb.append("</style>\n</head>\n<body>\n");

        // Header Section
        sb.append("<div class=\"section ").append("classic".equalsIgnoreCase(templateId) ? "header-center" : "").append("\">\n");
        sb.append("  <div class=\"name\">").append(escapeXml(defaultIfNull(pi.getFullName(), "Your Full Name"))).append("</div>\n");
        if (pi.getJobTitle() != null && !pi.getJobTitle().isEmpty()) {
            sb.append("  <div class=\"subtitle\">").append(escapeXml(pi.getJobTitle())).append("</div>\n");
        }

        // Contact Items
        sb.append("  <div class=\"contact-bar\">\n");
        if (isNotEmpty(pi.getEmail())) sb.append("    <span class=\"contact-item\">").append(escapeXml(pi.getEmail())).append("</span>\n");
        if (isNotEmpty(pi.getPhone())) sb.append("    <span class=\"contact-item\">").append(escapeXml(pi.getPhone())).append("</span>\n");
        if (isNotEmpty(pi.getLocation())) sb.append("    <span class=\"contact-item\">").append(escapeXml(pi.getLocation())).append("</span>\n");
        if (isNotEmpty(pi.getWebsite())) sb.append("    <span class=\"contact-item\">").append(escapeXml(pi.getWebsite())).append("</span>\n");
        if (isNotEmpty(pi.getLinkedin())) sb.append("    <span class=\"contact-item\">").append(escapeXml(pi.getLinkedin())).append("</span>\n");
        if (isNotEmpty(pi.getGithub())) sb.append("    <span class=\"contact-item\">").append(escapeXml(pi.getGithub())).append("</span>\n");
        sb.append("  </div>\n");
        sb.append("</div>\n");

        // Summary
        if (isNotEmpty(pi.getSummary()) && isSectionVisible(config, "summary")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Professional Summary</div>\n");
            sb.append("  <p style=\"font-size: 9.5pt; color: #374151;\">").append(escapeXml(pi.getSummary())).append("</p>\n");
            sb.append("</div>\n");
        }

        // Experience
        if (resume.getExperiences() != null && !resume.getExperiences().isEmpty() && isSectionVisible(config, "experience")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Work Experience</div>\n");
            for (Experience exp : resume.getExperiences()) {
                sb.append("  <div style=\"margin-bottom: 8px;\">\n");
                sb.append("    <div class=\"item-header\">\n");
                sb.append("      <div class=\"item-left\"><span class=\"role-title\">").append(escapeXml(exp.getPosition())).append("</span>");
                if (isNotEmpty(exp.getCompany())) {
                    sb.append(" &#8226; <span class=\"company-name\">").append(escapeXml(exp.getCompany())).append("</span>");
                }
                sb.append("      </div>\n");
                sb.append("      <div class=\"item-right\">").append(formatDateRange(exp.getStartDate(), exp.getEndDate(), exp.isCurrent()));
                if (isNotEmpty(exp.getLocation())) sb.append(" | ").append(escapeXml(exp.getLocation()));
                sb.append("      </div>\n");
                sb.append("    </div>\n");

                if (exp.getHighlights() != null && !exp.getHighlights().isEmpty()) {
                    sb.append("    <ul class=\"bullets\">\n");
                    for (String h : exp.getHighlights()) {
                        if (isNotEmpty(h)) sb.append("      <li>").append(escapeXml(h)).append("</li>\n");
                    }
                    sb.append("    </ul>\n");
                }
                sb.append("  </div>\n");
            }
            sb.append("</div>\n");
        }

        // Projects
        if (resume.getProjects() != null && !resume.getProjects().isEmpty() && isSectionVisible(config, "projects")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Key Projects</div>\n");
            for (Project prj : resume.getProjects()) {
                sb.append("  <div style=\"margin-bottom: 6px;\">\n");
                sb.append("    <div class=\"item-header\">\n");
                sb.append("      <div class=\"item-left\"><span class=\"role-title\">").append(escapeXml(prj.getTitle())).append("</span>");
                if (isNotEmpty(prj.getTechnologies())) {
                    sb.append(" <span style=\"font-size: 8.5pt; color: #4b5563;\">(").append(escapeXml(prj.getTechnologies())).append(")</span>");
                }
                sb.append("      </div>\n");
                sb.append("      <div class=\"item-right\">").append(formatDateRange(prj.getStartDate(), prj.getEndDate(), false)).append("</div>\n");
                sb.append("    </div>\n");
                if (prj.getHighlights() != null && !prj.getHighlights().isEmpty()) {
                    sb.append("    <ul class=\"bullets\">\n");
                    for (String h : prj.getHighlights()) {
                        if (isNotEmpty(h)) sb.append("      <li>").append(escapeXml(h)).append("</li>\n");
                    }
                    sb.append("    </ul>\n");
                }
                sb.append("  </div>\n");
            }
            sb.append("</div>\n");
        }

        // Skills
        if (resume.getSkills() != null && !resume.getSkills().isEmpty() && isSectionVisible(config, "skills")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Skills &amp; Competencies</div>\n");
            for (Skill skill : resume.getSkills()) {
                sb.append("  <div style=\"margin-bottom: 4px; font-size: 9.5pt;\">\n");
                if (isNotEmpty(skill.getCategory())) {
                    sb.append("    <strong>").append(escapeXml(skill.getCategory())).append(": </strong>\n");
                }
                if (skill.getItems() != null) {
                    sb.append("    <span>").append(escapeXml(String.join(", ", skill.getItems()))).append("</span>\n");
                }
                sb.append("  </div>\n");
            }
            sb.append("</div>\n");
        }

        // Education
        if (resume.getEducations() != null && !resume.getEducations().isEmpty() && isSectionVisible(config, "education")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Education</div>\n");
            for (Education edu : resume.getEducations()) {
                sb.append("  <div style=\"margin-bottom: 6px;\">\n");
                sb.append("    <div class=\"item-header\">\n");
                sb.append("      <div class=\"item-left\"><span class=\"role-title\">").append(escapeXml(edu.getDegree()));
                if (isNotEmpty(edu.getFieldOfStudy())) sb.append(" in ").append(escapeXml(edu.getFieldOfStudy()));
                sb.append("</span> &#8226; <span class=\"company-name\">").append(escapeXml(edu.getInstitution())).append("</span></div>\n");
                sb.append("      <div class=\"item-right\">").append(formatDateRange(edu.getStartDate(), edu.getEndDate(), false));
                if (isNotEmpty(edu.getLocation())) sb.append(" | ").append(escapeXml(edu.getLocation()));
                sb.append("      </div>\n");
                sb.append("    </div>\n");
                if (isNotEmpty(edu.getGpa())) {
                    sb.append("    <div style=\"font-size: 9pt; color: #4b5563;\">GPA: ").append(escapeXml(edu.getGpa())).append("</div>\n");
                }
                if (isNotEmpty(edu.getDescription())) {
                    sb.append("    <div style=\"font-size: 9pt; color: #4b5563;\">").append(escapeXml(edu.getDescription())).append("</div>\n");
                }
                sb.append("  </div>\n");
            }
            sb.append("</div>\n");
        }

        // Certifications
        if (resume.getCertifications() != null && !resume.getCertifications().isEmpty() && isSectionVisible(config, "certifications")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Certifications</div>\n");
            for (Certification cert : resume.getCertifications()) {
                sb.append("  <div style=\"margin-bottom: 4px; font-size: 9.5pt;\">\n");
                sb.append("    <strong>").append(escapeXml(cert.getName())).append("</strong>");
                if (isNotEmpty(cert.getIssuer())) sb.append(" &#8212; ").append(escapeXml(cert.getIssuer()));
                if (isNotEmpty(cert.getIssueDate())) sb.append(" (").append(escapeXml(cert.getIssueDate())).append(")");
                sb.append("  </div>\n");
            }
            sb.append("</div>\n");
        }

        // Languages
        if (resume.getLanguages() != null && !resume.getLanguages().isEmpty() && isSectionVisible(config, "languages")) {
            sb.append("<div class=\"section\">\n");
            sb.append("  <div class=\"section-title\">Languages</div>\n");
            sb.append("  <div style=\"font-size: 9.5pt;\">\n");
            List<String> langStrings = new ArrayList<>();
            for (Language lang : resume.getLanguages()) {
                String str = escapeXml(lang.getName());
                if (isNotEmpty(lang.getProficiency())) str += " (" + escapeXml(lang.getProficiency()) + ")";
                langStrings.add(str);
            }
            sb.append("    ").append(String.join(" &#8226; ", langStrings)).append("\n");
            sb.append("  </div>\n");
            sb.append("</div>\n");
        }

        // Custom Sections
        if (resume.getCustomSections() != null) {
            for (CustomSection cs : resume.getCustomSections()) {
                if (cs.getItems() != null && !cs.getItems().isEmpty()) {
                    sb.append("<div class=\"section\">\n");
                    sb.append("  <div class=\"section-title\">").append(escapeXml(cs.getTitle())).append("</div>\n");
                    for (CustomSection.CustomItem item : cs.getItems()) {
                        sb.append("  <div style=\"margin-bottom: 4px;\">\n");
                        sb.append("    <div class=\"item-header\">\n");
                        sb.append("      <div class=\"item-left\"><span class=\"role-title\">").append(escapeXml(item.getTitle())).append("</span>");
                        if (isNotEmpty(item.getSubtitle())) sb.append(" &#8226; ").append(escapeXml(item.getSubtitle()));
                        sb.append("      </div>\n");
                        if (isNotEmpty(item.getDate())) {
                            sb.append("      <div class=\"item-right\">").append(escapeXml(item.getDate())).append("</div>\n");
                        }
                        sb.append("    </div>\n");
                        if (isNotEmpty(item.getDescription())) {
                            sb.append("    <div style=\"font-size: 9pt; color: #4b5563;\">").append(escapeXml(item.getDescription())).append("</div>\n");
                        }
                        sb.append("  </div>\n");
                    }
                    sb.append("</div>\n");
                }
            }
        }

        sb.append("</body>\n</html>");
        return sb.toString();
    }

    private boolean isSectionVisible(ResumeConfig config, String sectionKey) {
        if (config.getVisibleSections() == null) return true;
        return config.getVisibleSections().getOrDefault(sectionKey, true);
    }

    private String formatDateRange(String start, String end, boolean isCurrent) {
        if (!isNotEmpty(start) && !isNotEmpty(end)) return "";
        String s = isNotEmpty(start) ? start : "";
        String e = isCurrent ? "Present" : (isNotEmpty(end) ? end : "");
        if (s.isEmpty() && e.isEmpty()) return "";
        if (s.isEmpty()) return e;
        if (e.isEmpty()) return s;
        return s + " – " + e;
    }

    private boolean isNotEmpty(String str) {
        return str != null && !str.trim().isEmpty();
    }

    private String defaultIfNull(String val, String def) {
        return isNotEmpty(val) ? val : def;
    }

    private String escapeXml(String text) {
        if (text == null) return "";
        return text.replace("&", "&amp;")
                   .replace("<", "&lt;")
                   .replace(">", "&gt;")
                   .replace("\"", "&quot;")
                   .replace("'", "&apos;");
    }
}
