package com.resumebuilder.service;

import com.resumebuilder.model.AtsFeedback;
import com.resumebuilder.model.ResumeData;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AtsValidationService {

    public AtsFeedback validateResume(ResumeData resume) {
        AtsFeedback feedback = new AtsFeedback();
        int score = 0;
        List<String> passed = new ArrayList<>();
        List<String> improvements = new ArrayList<>();

        // 1. Personal Info Checks
        if (resume.getPersonalInfo() != null) {
            String name = resume.getPersonalInfo().getFullName();
            String email = resume.getPersonalInfo().getEmail();
            String phone = resume.getPersonalInfo().getPhone();
            String summary = resume.getPersonalInfo().getSummary();

            if (name != null && !name.trim().isEmpty()) {
                score += 15;
                passed.add("Full name provided clearly");
            } else {
                improvements.add("Add your full name in personal information");
            }

            if (email != null && email.contains("@") && email.contains(".")) {
                score += 10;
                passed.add("Valid contact email included");
            } else {
                improvements.add("Provide a valid contact email address");
            }

            if (phone != null && !phone.trim().isEmpty()) {
                score += 10;
                passed.add("Phone number provided");
            } else {
                improvements.add("Include a phone number for recruiter outreach");
            }

            if (summary != null && summary.trim().length() >= 50) {
                score += 15;
                passed.add("Strong professional summary (50+ characters)");
            } else {
                improvements.add("Expand professional summary with quantifiable career impact");
            }
        }

        // 2. Work Experience Checks
        if (resume.getExperiences() != null && !resume.getExperiences().isEmpty()) {
            score += 20;
            passed.add("Included " + resume.getExperiences().size() + " work experience entry/entries");

            boolean hasBullets = resume.getExperiences().stream()
                    .anyMatch(exp -> exp.getHighlights() != null && !exp.getHighlights().isEmpty());
            if (hasBullets) {
                score += 10;
                passed.add("Bullet points used in work history for readability");
            } else {
                improvements.add("Add bullet points highlighting specific achievements in your roles");
            }
        } else {
            improvements.add("Add at least one relevant work or internship experience");
        }

        // 3. Education Checks
        if (resume.getEducations() != null && !resume.getEducations().isEmpty()) {
            score += 10;
            passed.add("Education credentials included");
        } else {
            improvements.add("Add your educational background or degrees");
        }

        // 4. Skills Checks
        if (resume.getSkills() != null && !resume.getSkills().isEmpty()) {
            int totalSkills = resume.getSkills().stream()
                    .mapToInt(s -> s.getItems() != null ? s.getItems().size() : 0)
                    .sum();
            if (totalSkills >= 5) {
                score += 10;
                passed.add("Solid skill list with " + totalSkills + " key competencies");
            } else {
                improvements.add("List at least 5-8 relevant technical or core skills");
            }
        } else {
            improvements.add("Add skills section with targeted industry keywords");
        }

        // Calculate Word Count
        int wordCount = calculateWordCount(resume);
        feedback.setWordCount(wordCount);
        feedback.setEstimatedPages(wordCount > 450 ? 2 : 1);

        if (wordCount < 150) {
            improvements.add("Your resume seems brief (under 150 words). Add more details on key projects or impact.");
        } else if (wordCount > 700) {
            improvements.add("Your resume exceeds 700 words. Consider condensing to fit cleanly onto 1-2 pages.");
        } else {
            passed.add("Optimal word count (" + wordCount + " words) for a 1-page resume");
        }

        // Clamp score 0 - 100
        score = Math.min(100, Math.max(0, score));
        feedback.setScore(score);

        if (score >= 85) {
            feedback.setStatus("Excellent");
        } else if (score >= 65) {
            feedback.setStatus("Good");
        } else {
            feedback.setStatus("Needs Improvement");
        }

        feedback.setPassedChecks(passed);
        feedback.setImprovements(improvements);
        return feedback;
    }

    private int calculateWordCount(ResumeData resume) {
        StringBuilder sb = new StringBuilder();
        if (resume.getPersonalInfo() != null) {
            sb.append(" ").append(nullToEmpty(resume.getPersonalInfo().getFullName()));
            sb.append(" ").append(nullToEmpty(resume.getPersonalInfo().getJobTitle()));
            sb.append(" ").append(nullToEmpty(resume.getPersonalInfo().getSummary()));
        }
        if (resume.getExperiences() != null) {
            for (var exp : resume.getExperiences()) {
                sb.append(" ").append(nullToEmpty(exp.getPosition()));
                sb.append(" ").append(nullToEmpty(exp.getCompany()));
                if (exp.getHighlights() != null) {
                    for (String h : exp.getHighlights()) sb.append(" ").append(nullToEmpty(h));
                }
            }
        }
        if (resume.getProjects() != null) {
            for (var prj : resume.getProjects()) {
                sb.append(" ").append(nullToEmpty(prj.getTitle()));
                sb.append(" ").append(nullToEmpty(prj.getTechnologies()));
                if (prj.getHighlights() != null) {
                    for (String h : prj.getHighlights()) sb.append(" ").append(nullToEmpty(h));
                }
            }
        }
        String text = sb.toString().trim();
        if (text.isEmpty()) return 0;
        return text.split("\\s+").length;
    }

    private String nullToEmpty(String str) {
        return str == null ? "" : str;
    }
}
