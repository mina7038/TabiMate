package com.tabimate.backend.auth.oauth;

import com.tabimate.backend.auth.jwt.JwtProvider;
import com.tabimate.backend.user.entity.Provider;
import com.tabimate.backend.user.entity.Role;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.repository.UserRepository;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class KakaoLoginSuccessHandler
        implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtProvider jwtProvider;

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException, ServletException {

        OAuth2User oauth2User =
                (OAuth2User) authentication.getPrincipal();

        Map<String, Object> attributes =
                oauth2User.getAttributes();

        // 카카오 고유 ID
        String providerId =
                String.valueOf(attributes.get("id"));

        // kakao_account
        Map<String, Object> kakaoAccount =
                (Map<String, Object>) attributes.get("kakao_account");

        Map<String, Object> profile =
                kakaoAccount == null
                        ? null
                        : (Map<String, Object>) kakaoAccount.get("profile");

        String nickname =
                profile == null
                        ? null
                        : (String) profile.get("nickname");

        String profileImage =
                profile == null
                        ? null
                        : (String) profile.get("profile_image_url");

        // 기존 카카오 회원 조회
        User user = userRepository
                .findByProviderAndProviderId(
                        Provider.KAKAO,
                        providerId
                )
                .orElseGet(() -> {

                    User newUser = User.builder()
                            .email(null)
                            .nickname(nickname)
                            .profileImage(profileImage)
                            .provider(Provider.KAKAO)
                            .providerId(providerId)
                            .role(Role.USER)
                            .onboardingCompleted(false)
                            .build();

                    return userRepository.save(newUser);
                });

        // TabiMate JWT 발급
        String token =
                jwtProvider.createToken(user.getId());

        System.out.println(
                "카카오 로그인 완료 userId = "
                        + user.getId()
        );

        // 일단 개발 중 임시 처리
        response.sendRedirect(
                "http://localhost:5173/oauth/kakao"
                        + "?token=" + token
        );
    }
}