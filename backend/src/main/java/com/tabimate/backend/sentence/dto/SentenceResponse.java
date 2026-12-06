package com.tabimate.backend.sentence.dto;

import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor
public class SentenceResponse {

    private Long id;

    private String japanese;

    private String reading;

    private String romanization;

    private String korean;

    private List<ExampleResponse> examples;

    private JapaneseLevel level;

    private SituationCategory category;

    public static SentenceResponse from(Sentence sentence) {
        return SentenceResponse.builder()
                .id(sentence.getId())
                .japanese(sentence.getJapanese())
                .reading(sentence.getReading())
                .romanization(sentence.getRomanization())
                .korean(sentence.getKorean())
                .examples(
                        sentence.getExamples()
                                .stream()
                                .map(ExampleResponse::from)
                                .toList()
                )
                .level(sentence.getLevel())
                .category(sentence.getCategory())
                .build();
    }
}