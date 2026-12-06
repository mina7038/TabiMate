package com.tabimate.backend.user.dto;

import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record OnboardingRequest(

        @NotBlank
        @Size(min = 2, max = 8)
        String nickname,

        @NotNull
        JapaneseLevel level,

        @NotNull
        List<SituationCategory> categories

) {
}