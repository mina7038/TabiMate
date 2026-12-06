package com.tabimate.backend.user.entity;

import com.tabimate.backend.common.entity.BaseEntity;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class User extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String email;

    @Column
    @Size(min = 2, max = 8)
    private String nickname;

    private String profileImage;

    @Column(nullable = false)
    @Builder.Default
    private Boolean onboardingCompleted = false;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Provider provider;

    private String providerId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @OneToMany(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )

    @Builder.Default
    private List<UserInterest> interests = new ArrayList<>();

    @Enumerated(EnumType.STRING)
    private JapaneseLevel level;

    public void completeOnboarding(
            String nickname,
            JapaneseLevel level
    ) {
        this.nickname = nickname;
        this.level = level;
        this.onboardingCompleted = true;
    }

    public void addInterest(UserInterest interest) {
        interests.add(interest);
        interest.assignUser(this);
    }

}