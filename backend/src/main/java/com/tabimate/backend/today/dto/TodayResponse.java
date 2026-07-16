package com.tabimate.backend.today.dto;

public class TodayResponse {

    private Long id;
    private String category;
    private String level;

    private String japanese;
    private String reading;
    private String romanization;
    private String korean;

    private String exampleJapanese;
    private String exampleKorean;

    private boolean favorite;

    public TodayResponse(Long id,
                         String category,
                         String level,
                         String japanese,
                         String reading,
                         String romanization,
                         String korean,
                         String exampleJapanese,
                         String exampleKorean,
                         boolean favorite) {

        this.id = id;
        this.category = category;
        this.level = level;
        this.japanese = japanese;
        this.reading = reading;
        this.romanization = romanization;
        this.korean = korean;
        this.exampleJapanese = exampleJapanese;
        this.exampleKorean = exampleKorean;
        this.favorite = favorite;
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

    public String getExampleJapanese() {
        return exampleJapanese;
    }

    public String getExampleKorean() {
        return exampleKorean;
    }

    public boolean isFavorite() {
        return favorite;
    }
}