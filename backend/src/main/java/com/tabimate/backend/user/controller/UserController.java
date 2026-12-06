package com.tabimate.backend.user.controller;

import com.tabimate.backend.auth.security.UserPrincipal;
import com.tabimate.backend.common.response.ApiResponse;
import com.tabimate.backend.user.dto.OnboardingRequest;
import com.tabimate.backend.user.dto.UserResponse;
import com.tabimate.backend.user.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ApiResponse<UserResponse> getMyInfo(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        UserResponse response = userService.getMyInfo(principal.getId());

        return ApiResponse.success(
                "사용자 조회 성공",
                response
        );
    }

    @PatchMapping("/onboarding")
    public ApiResponse<Void> completeOnboarding(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody OnboardingRequest request
    ) {

        userService.completeOnboarding(
                principal.getId(),
                request
        );

        return ApiResponse.success("온보딩이 완료되었습니다.");
    }
}