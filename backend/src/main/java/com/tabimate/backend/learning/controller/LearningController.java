package com.tabimate.backend.learning.controller;

import com.tabimate.backend.auth.security.UserPrincipal;
import com.tabimate.backend.common.response.ApiResponse;
import com.tabimate.backend.learning.dto.LearningCompleteResponse;
import com.tabimate.backend.learning.dto.LearningResponse;
import com.tabimate.backend.learning.dto.LearningStatsResponse;
import com.tabimate.backend.learning.service.LearningService;
import com.tabimate.backend.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/learning")
@RequiredArgsConstructor
public class LearningController {

    private final LearningService learningService;

    @GetMapping
    public ApiResponse<List<LearningResponse>> getLearning(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        List<LearningResponse> result =
                learningService.getLearning(principal.getUser());

        return ApiResponse.success(
                "학습 문장을 조회했습니다.",
                result
        );
    }

    @PostMapping("/complete")
    public ApiResponse<LearningCompleteResponse> completeLearning(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        LearningCompleteResponse result =
                learningService.completeLearning(
                        principal.getId()
                );

        return ApiResponse.success(
                "오늘의 학습을 완료했습니다.",
                result
        );
    }

    @GetMapping("/stats")
    public ApiResponse<LearningStatsResponse> getStats(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        LearningStatsResponse response =
                learningService.getStats(
                        principal.getId()
                );

        return ApiResponse.success(
                "학습 통계 조회 성공",
                response
        );
    }
}