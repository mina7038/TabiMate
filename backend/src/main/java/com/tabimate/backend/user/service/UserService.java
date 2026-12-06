package com.tabimate.backend.user.service;

import com.tabimate.backend.user.dto.OnboardingRequest;
import com.tabimate.backend.user.entity.Provider;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.entity.UserInterest;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import com.tabimate.backend.user.repository.UserInterestRepository;
import com.tabimate.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.tabimate.backend.user.dto.UserResponse;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserInterestRepository userInterestRepository;

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public Optional<User> findByProviderAndProviderId(
            Provider provider,
            String providerId
    ) {
        return userRepository.findByProviderAndProviderId(provider, providerId);
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public UserResponse getMyInfo(Long userId) {

        User user = userRepository.findByIdWithInterests(userId)
                .orElseThrow(() ->
                        new RuntimeException("사용자를 찾을 수 없습니다.")
                );

        return UserResponse.from(user);
    }

    @Transactional
    public void completeOnboarding(
            Long userId,
            OnboardingRequest request
    ) {
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("사용자를 찾을 수 없습니다.")
                );

        user.completeOnboarding(
                request.nickname(),
                request.level()
        );

        user.getInterests().clear();

        for (SituationCategory category : request.categories()) {

            UserInterest interest = UserInterest.builder()
                    .category(category)
                    .build();

            user.addInterest(interest);
        }

        userRepository.save(user);
    }

}