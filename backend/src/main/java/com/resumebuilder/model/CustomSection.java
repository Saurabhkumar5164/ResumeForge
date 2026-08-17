package com.resumebuilder.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class CustomSection {
    private String id;
    private String title;
    private List<CustomItem> items;

    public CustomSection() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public List<CustomItem> getItems() { return items; }
    public void setItems(List<CustomItem> items) { this.items = items; }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CustomItem {
        private String id;
        private String title;
        private String subtitle;
        private String date;
        private String description;

        public CustomItem() {}

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public String getSubtitle() { return subtitle; }
        public void setSubtitle(String subtitle) { this.subtitle = subtitle; }

        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
    }
}
