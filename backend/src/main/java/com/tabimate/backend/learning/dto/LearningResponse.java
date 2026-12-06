package com.tabimate.backend.learning.dto;

import com.tabimate.backend.sentence.dto.ExampleResponse;
import com.tabimate.backend.sentence.entity.Sentence;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor
public class LearningResponse {

    private Long id;

    private String japanese;
    private String reading;
    private String romanization;
    private String korean;

    private boolean favorite;

    private List<ExampleResponse> examples;

    public static LearningResponse from(Sentence sentence,
                                        boolean favorite) {
        return LearningResponse.builder()
                .id(sentence.getId())
                .japanese(sentence.getJapanese())
                .reading(sentence.getReading())
                .romanization(sentence.getRomanization())
                .korean(sentence.getKorean())
                .favorite(favorite)
                .examples(
                        sentence.getExamples()
                                .stream()
                                .map(ExampleResponse::from)
                                .toList()
                )
                .build();
    }
}
