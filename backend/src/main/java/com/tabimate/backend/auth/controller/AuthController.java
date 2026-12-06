package com.tabimate.backend.auth.controller;

import com.tabimate.backend.auth.dto.EmailSendRequest;
import com.tabimate.backend.auth.dto.EmailVerifyRequest;
import com.tabimate.backend.auth.dto.LoginRequest;
import com.tabimate.backend.auth.dto.LoginResponse;
import com.tabimate.backend.auth.jwt.JwtProvider;
import com.tabimate.backend.auth.service.AuthService;
import com.tabimate.backend.common.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final JwtProvider jwtProvider;

    @PostMapping("/email/send")
    public ApiResponse<Void> sendEmail(
            @Valid @RequestBody EmailSendRequest request
    ) {

        authService.sendEmailCode(request.getEmail());

        return ApiResponse.success(
                "인증번호를 전송했습니다.",
                null
        );
    }

    @PostMapping("/email/verify")
    public ApiResponse<Void> verifyEmail(
            @Valid @RequestBody EmailVerifyRequest request
    ) {

        authService.verifyEmail(
                request.getEmail(),
                request.getCode()
        );

        return ApiResponse.success(
                "이메일 인증이 완료되었습니다.",
                null
        );
    }

    @GetMapping("/token")
    public String token() {
        return jwtProvider.createToken(1L);
    }

    @PostMapping("/login")
    public ApiResponse<LoginResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {

        LoginResponse response =
                authService.login(request.getEmail());

        return ApiResponse.success(
                "로그인 성공",
                response
        );
    }
}