package com.tabimate.backend.favorite.dto;

import com.tabimate.backend.sentence.dto.ExampleResponse;
import com.tabimate.backend.user.entity.enums.SituationCategory;

import java.util.List;

public record FavoriteSentenceResponse(
        Long id,
        String japanese,
        String romanization,
        String korean,
        SituationCategory category,
        List<ExampleResponse> examples
) {
}