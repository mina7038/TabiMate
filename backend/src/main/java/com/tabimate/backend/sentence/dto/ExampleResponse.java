package com.tabimate.backend.sentence.dto;

import com.tabimate.backend.sentence.entity.ExampleSentence;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class ExampleResponse {

    private String japanese;

    private String romanization;

    private String korean;

    public static ExampleResponse from(ExampleSentence example) {
        return ExampleResponse.builder()
                .japanese(example.getJapanese())
                .romanization(example.getRomanization())
                .korean(example.getKorean())
                .build();
    }
}
