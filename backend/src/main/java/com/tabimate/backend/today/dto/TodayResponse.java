package com.tabimate.backend.today.dto;

import com.tabimate.backend.sentence.dto.ExampleResponse;

import java.util.List;

public class TodayResponse {

    private Long id;
    private String category;
    private String level;

    private String japanese;
    private String reading;
    private String romanization;
    private String korean;
    private List<ExampleResponse> examples;

    private boolean favorite;

    private boolean completed;

    public TodayResponse(
            Long id,
            String category,
            String level,
            String japanese,
            String reading,
            String romanization,
            String korean,
            List<ExampleResponse> examples,
            boolean favorite,
            boolean completed) {

        this.id = id;
        this.category = category;
        this.level = level;
        this.japanese = japanese;
        this.reading = reading;
        this.romanization = romanization;
        this.korean = korean;
        this.examples = examples;
        this.favorite = favorite;
        this.completed = completed;
    }

    public Long getId() {
        return id;
    }

    public String getCategory() {
        return category;
    }

    public String getLevel() {
        return level;
    }

    public String getJapanese() {
        return japanese;
    }

    public String getReading() {
        return reading;
    }

    public String getRomanization() {
        return romanization;
    }

    public String getKorean() {
        return korean;
    }

    public List<ExampleResponse> getExamples() {
        return examples;
    }

    public boolean isFavorite() {
        return favorite;
    }

    public boolean isCompleted() {
        return completed;
    }
}