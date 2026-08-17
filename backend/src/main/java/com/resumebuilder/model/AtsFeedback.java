package com.resumebuilder.model;

import java.util.ArrayList;
import java.util.List;

public class AtsFeedback {
    private int score; // 0 to 100
    private String status; // "Needs Work", "Good", "Excellent"
    private List<String> passedChecks = new ArrayList<>();
    private List<String> improvements = new ArrayList<>();
    private int wordCount;
    private int estimatedPages;

    public AtsFeedback() {}

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public List<String> getPassedChecks() { return passedChecks; }
    public void setPassedChecks(List<String> passedChecks) { this.passedChecks = passedChecks; }

    public List<String> getImprovements() { return improvements; }
    public void setImprovements(List<String> improvements) { this.improvements = improvements; }

    public int getWordCount() { return wordCount; }
    public void setWordCount(int wordCount) { this.wordCount = wordCount; }

    public int getEstimatedPages() { return estimatedPages; }
    public void setEstimatedPages(int estimatedPages) { this.estimatedPages = estimatedPages; }
}
