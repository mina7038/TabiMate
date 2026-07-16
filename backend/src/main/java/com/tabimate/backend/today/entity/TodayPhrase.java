package com.tabimate.backend.today.entity;

import jakarta.persistence.*;

@Entity
public class TodayPhrase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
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

    public TodayPhrase() {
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

    public void setCategory(String category) {
        this.category = category;
    }

    public void setLevel(String level) {
        this.level = level;
    }

    public void setJapanese(String japanese) {
        this.japanese = japanese;
    }

    public void setReading(String reading) {
        this.reading = reading;
    }

    public void setRomanization(String romanization) {
        this.romanization = romanization;
    }

    public void setKorean(String korean) {
        this.korean = korean;
    }

    public void setExampleJapanese(String exampleJapanese) {
        this.exampleJapanese = exampleJapanese;
    }

    public void setExampleKorean(String exampleKorean) {
        this.exampleKorean = exampleKorean;
    }

    public void setFavorite(boolean favorite) {
        this.favorite = favorite;
    }
}
