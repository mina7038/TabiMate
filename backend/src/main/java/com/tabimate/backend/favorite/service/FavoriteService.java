package com.tabimate.backend.favorite.service;

import com.tabimate.backend.favorite.dto.FavoriteSentenceResponse;
import java.util.List;
import com.tabimate.backend.favorite.entity.UserFavorite;
import com.tabimate.backend.favorite.repository.UserFavoriteRepository;
import com.tabimate.backend.sentence.dto.ExampleResponse;
import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.sentence.repository.SentenceRepository;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final UserFavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final SentenceRepository sentenceRepository;

    @Transactional
    public boolean toggleFavorite(
            Long userId,
            Long sentenceId
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "사용자를 찾을 수 없습니다."
                        )
                );

        Sentence sentence = sentenceRepository.findById(sentenceId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "문장을 찾을 수 없습니다."
                        )
                );

        return favoriteRepository
                .findByUserAndSentence(user, sentence)
                .map(favorite -> {
                    favoriteRepository.delete(favorite);
                    return false;
                })
                .orElseGet(() -> {

                    UserFavorite favorite =
                            UserFavorite.builder()
                                    .user(user)
                                    .sentence(sentence)
                                    .build();

                    favoriteRepository.save(favorite);

                    return true;
                });
    }

    @Transactional(readOnly = true)
    public List<FavoriteSentenceResponse> getFavorites(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "사용자를 찾을 수 없습니다."
                        )
                );

        return favoriteRepository.findByUser(user)
                .stream()
                .map(favorite -> {

                    Sentence sentence =
                            favorite.getSentence();

                    return new FavoriteSentenceResponse(
                            sentence.getId(),
                            sentence.getJapanese(),
                            sentence.getRomanization(),
                            sentence.getKorean(),
                            sentence.getCategory(),
                            sentence.getExamples()
                                    .stream()
                                    .map(ExampleResponse::from)
                                    .toList()
                    );
                })
                .toList();
    }
}