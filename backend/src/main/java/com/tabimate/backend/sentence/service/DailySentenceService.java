package com.tabimate.backend.sentence.service;

import com.tabimate.backend.sentence.entity.DailySentence;
import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.sentence.repository.DailySentenceRepository;
import com.tabimate.backend.sentence.repository.SentenceRepository;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.entity.UserInterest;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import com.tabimate.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class DailySentenceService {

    private final DailySentenceRepository dailySentenceRepository;
    private final SentenceRepository sentenceRepository;
    private final UserRepository userRepository;

    @Transactional
    public DailySentence getTodaySentence(User user) {

        User loadedUser = userRepository.findByIdWithInterests(user.getId())
                .orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다."));

        return dailySentenceRepository.findByUserAndDate(loadedUser, LocalDate.now())
                .orElseGet(() -> createTodaySentence(loadedUser));
    }

    private DailySentence createTodaySentence(User user) {

        // 관심 카테고리 추출
        List<SituationCategory> categories =
                user.getInterests().stream()
                        .map(UserInterest::getCategory)
                        .toList();

        // 레벨 + 관심사에 맞는 문장 조회
        List<Sentence> candidates =
                sentenceRepository.findByLevelAndCategoryIn(
                        user.getLevel(),
                        categories
                );

        if (candidates.isEmpty()) {
            throw new IllegalArgumentException("추천할 문장이 없습니다.");
        }

        // 랜덤 선택
        Sentence sentence =
                candidates.get(new Random().nextInt(candidates.size()));

        Integer currentCycle =
                dailySentenceRepository.findCurrentCycle(user);

        if (currentCycle == null) {
            currentCycle = 1;
        }

        DailySentence dailySentence = DailySentence.builder()
                .user(user)
                .sentence(sentence)
                .date(LocalDate.now())
                .cycle(currentCycle)
                .completed(false)
                .build();

        return dailySentenceRepository.save(dailySentence);
    }

    @Transactional
    public DailySentence completeTodayLearning(Long userId) {

        User loadedUser =
                userRepository.findById(userId)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "사용자를 찾을 수 없습니다."
                                )
                        );

        DailySentence dailySentence =
                dailySentenceRepository
                        .findByUserAndDate(
                                loadedUser,
                                LocalDate.now()
                        )
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "오늘의 학습 기록이 없습니다."
                                )
                        );

        dailySentence.complete();

        return dailySentence;
    }
}