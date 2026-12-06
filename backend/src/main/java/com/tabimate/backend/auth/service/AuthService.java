package com.tabimate.backend.auth.service;

import com.tabimate.backend.auth.dto.LoginResponse;
import com.tabimate.backend.auth.entity.EmailVerification;
import com.tabimate.backend.auth.jwt.JwtProvider;
import com.tabimate.backend.auth.repository.EmailVerificationRepository;
import com.tabimate.backend.user.entity.Provider;
import com.tabimate.backend.user.entity.Role;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final EmailVerificationRepository emailVerificationRepository;
    private final MailService mailService;

    private final UserRepository userRepository;
    private final JwtProvider jwtProvider;

    // 6자리 인증번호 생성
    private String createVerificationCode() {
        return String.valueOf(
                (int) (Math.random() * 900000) + 100000
        );
    }

    // 인증번호 생성 후 DB 저장
    public void sendEmailCode(String email) {

        String code = createVerificationCode();

        EmailVerification verification =
                EmailVerification.builder()
                        .email(email)
                        .code(code)
                        .verified(false)
                        .expiredAt(LocalDateTime.now().plusMinutes(5))
                        .build();

        emailVerificationRepository.save(verification);

        mailService.sendVerificationEmail(email, code);
    }

    public void verifyEmail(String email, String code) {

        EmailVerification verification =
                emailVerificationRepository
                        .findTopByEmailOrderByCreatedAtDesc(email)
                        .orElseThrow(() ->
                                new RuntimeException("인증번호가 존재하지 않습니다.")
                        );

        if (!verification.getCode().equals(code)) {
            throw new RuntimeException("인증번호가 일치하지 않습니다.");
        }

        if (verification.getExpiredAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("인증번호가 만료되었습니다.");
        }

        verification.verify();

        emailVerificationRepository.save(verification);
    }


    public LoginResponse login(String email) {

        // 1. 이메일 인증 확인
        EmailVerification verification =
                emailVerificationRepository
                        .findTopByEmailOrderByCreatedAtDesc(email)
                        .orElseThrow(() ->
                                new RuntimeException("인증 정보가 없습니다.")
                        );

        if (!verification.isVerified()) {
            throw new RuntimeException("이메일 인증이 완료되지 않았습니다.");
        }

        // 2. 회원 조회 (없으면 생성)
        User user = userRepository.findByEmail(email)
                .orElseGet(() -> {

                    User newUser = User.builder()
                            .email(email)
                            .provider(Provider.EMAIL)
                            .role(Role.USER)
                            .build();

                    return userRepository.save(newUser);
                });

        // 3. JWT 생성
        String accessToken = jwtProvider.createToken(user.getId());

        // 4. 반환
        return new LoginResponse(
                accessToken,
                user.getNickname()
        );
    }
}