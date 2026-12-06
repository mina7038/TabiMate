package com.tabimate.backend.user.dto;

import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class UserResponse {

    private Long id;
    private String email;
    private String nickname;
    private String profileImage;
    private Boolean onboardingCompleted;

    private JapaneseLevel level;
    private List<String> interests;

    public static UserResponse from(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .nickname(user.getNickname())
                .profileImage(user.getProfileImage())
                .onboardingCompleted(user.getOnboardingCompleted())
                .level(user.getLevel())
                .interests(
                        user.getInterests()
                                .stream()
                                .map(interest -> interest.getCategory().name())
                                .toList()
                )
                .build();
    }
}