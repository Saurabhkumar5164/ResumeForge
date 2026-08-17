package com.resumebuilder.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;
import java.util.Map;

@JsonIgnoreProperties(ignoreUnknown = true)
public class ResumeConfig {
    private String templateId; // "modern", "classic", "creative", "minimalist", "tech"
    private String themeColor;  // e.g. "#1e3a8a"
    private String fontFamily;  // e.g. "Inter", "Merriweather", "Poppins"
    private String spacing;     // "compact", "normal", "spacious"
    private List<String> sectionOrder;
    private Map<String, Boolean> visibleSections;

    public ResumeConfig() {
        this.templateId = "modern";
        this.themeColor = "#1e40af";
        this.fontFamily = "Inter";
        this.spacing = "normal";
    }

    public String getTemplateId() { return templateId; }
    public void setTemplateId(String templateId) { this.templateId = templateId; }

    public String getThemeColor() { return themeColor; }
    public void setThemeColor(String themeColor) { this.themeColor = themeColor; }

    public String getFontFamily() { return fontFamily; }
    public void setFontFamily(String fontFamily) { this.fontFamily = fontFamily; }

    public String getSpacing() { return spacing; }
    public void setSpacing(String spacing) { this.spacing = spacing; }

    public List<String> getSectionOrder() { return sectionOrder; }
    public void setSectionOrder(List<String> sectionOrder) { this.sectionOrder = sectionOrder; }

    public Map<String, Boolean> getVisibleSections() { return visibleSections; }
    public void setVisibleSections(Map<String, Boolean> visibleSections) { this.visibleSections = visibleSections; }
}
