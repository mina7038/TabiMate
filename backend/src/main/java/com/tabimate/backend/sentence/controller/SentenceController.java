package com.tabimate.backend.sentence.controller;

import com.tabimate.backend.auth.security.UserPrincipal;
import com.tabimate.backend.common.response.ApiResponse;
import com.tabimate.backend.sentence.dto.SentenceResponse;
import com.tabimate.backend.sentence.service.SentenceService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sentences")
@RequiredArgsConstructor
public class SentenceController {

    private final SentenceService sentenceService;

    @GetMapping("/today")
    public ApiResponse<SentenceResponse> getTodaySentence(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        SentenceResponse response =
                sentenceService.getTodaySentence(principal.getId());

        return ApiResponse.success(
                "오늘의 일본어 조회 성공",
                response
        );
    }

    @PostMapping("/today/complete")
    public ApiResponse<Void> completeTodayLearning(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        sentenceService.completeTodayLearning(
                principal.getId()
        );

        return ApiResponse.success(
                "오늘 학습 완료",
                null
        );
    }
}
