package com.tabimate.backend.learning.dto;

import com.tabimate.backend.sentence.entity.DailySentence;

import java.time.LocalDate;

public record LearningCompleteResponse(
        Long dailySentenceId,
        LocalDate date,
        boolean completed
) {

    public static LearningCompleteResponse from(
            DailySentence dailySentence
    ) {
        return new LearningCompleteResponse(
                dailySentence.getId(),
                dailySentence.getDate(),
                dailySentence.isCompleted()
        );
    }
}