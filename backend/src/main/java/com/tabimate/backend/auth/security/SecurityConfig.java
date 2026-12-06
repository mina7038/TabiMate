package com.tabimate.backend.auth.security;

import com.tabimate.backend.auth.jwt.JwtFilter;
import com.tabimate.backend.auth.oauth.KakaoLoginSuccessHandler;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;
    private final KakaoLoginSuccessHandler kakaoLoginSuccessHandler;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
                .csrf(csrf -> csrf.disable())
                .cors(Customizer.withDefaults())

                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                )

                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**", "/oauth2/**", "/login/oauth2/**").permitAll()
                        .requestMatchers("/api/**").authenticated()
                        .anyRequest().permitAll()
                )

                .oauth2Login(oauth2 -> oauth2

                        .successHandler(kakaoLoginSuccessHandler)

                        .failureHandler((request, response, exception) -> {

                            System.out.println("===== KAKAO LOGIN ERROR =====");
                            exception.printStackTrace();

                            response.setContentType("text/plain;charset=UTF-8");
                            response.getWriter().write(
                                    "카카오 로그인 실패\n\n" +
                                            exception.getClass().getName() +
                                            "\n" +
                                            exception.getMessage()
                            );
                        })
                )

                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint((request, response, authException) -> {
                            response.setStatus(401);
                            response.setContentType("application/json;charset=UTF-8");
                            response.getWriter().write(
                                    "{\"message\":\"로그인이 필요합니다.\"}"
                            );
                        })
                )

                .addFilterBefore(jwtFilter,
                        UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}