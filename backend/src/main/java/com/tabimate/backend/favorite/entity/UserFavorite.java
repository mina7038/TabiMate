package com.tabimate.backend.favorite.entity;

import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
        name = "user_favorite",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_user_sentence_favorite",
                        columnNames = {"user_id", "sentence_id"}
                )
        }
)
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class UserFavorite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sentence_id", nullable = false)
    private Sentence sentence;
}