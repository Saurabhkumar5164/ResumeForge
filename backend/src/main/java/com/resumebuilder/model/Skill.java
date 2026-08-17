package com.resumebuilder.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Skill {
    private String id;
    private String category;
    private List<String> items;

    public Skill() {}

    public Skill(String id, String category, List<String> items) {
        this.id = id;
        this.category = category;
        this.items = items;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public List<String> getItems() { return items; }
    public void setItems(List<String> items) { this.items = items; }
}
