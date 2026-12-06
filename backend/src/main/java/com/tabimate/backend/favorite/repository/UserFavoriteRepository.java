package com.tabimate.backend.favorite.repository;

import com.tabimate.backend.favorite.entity.UserFavorite;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.sentence.entity.Sentence;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserFavoriteRepository
        extends JpaRepository<UserFavorite, Long> {

    Optional<UserFavorite> findByUserAndSentence(
            User user,
            Sentence sentence
    );

    boolean existsByUserAndSentence(
            User user,
            Sentence sentence
    );

    List<UserFavorite> findByUser(User user);
}