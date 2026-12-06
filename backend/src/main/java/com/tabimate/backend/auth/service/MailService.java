package com.tabimate.backend.auth.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MailService {

    private final JavaMailSender mailSender;

    public void sendVerificationEmail(String email, String code) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("[TabiMate] 이메일 인증번호");

        message.setText(
                """
                안녕하세요.

                TabiMate 이메일 인증번호입니다.

                인증번호 : %s

                인증번호는 5분 동안 유효합니다.
                """
                        .formatted(code)
        );

        mailSender.send(message);
    }
}