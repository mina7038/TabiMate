package com.tabimate.backend.learning.service;

import com.tabimate.backend.favorite.repository.UserFavoriteRepository;
import com.tabimate.backend.learning.dto.LearningCompleteResponse;
import com.tabimate.backend.learning.dto.LearningResponse;
import com.tabimate.backend.learning.dto.LearningStatsResponse;
import com.tabimate.backend.sentence.entity.DailySentence;
import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.sentence.repository.SentenceRepository;
import com.tabimate.backend.sentence.service.DailySentenceService;
import com.tabimate.backend.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.tabimate.backend.sentence.repository.DailySentenceRepository;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LearningService {

    private final SentenceRepository sentenceRepository;
    private final DailySentenceService dailySentenceService;
    private final DailySentenceRepository dailySentenceRepository;
    private final UserFavoriteRepository userFavoriteRepository;

    @Transactional
    public List<LearningResponse> getLearning(User user) {

        DailySentence today =
                dailySentenceService.getTodaySentence(user);

        Sentence todaySentence = today.getSentence();
        Long todaySentenceId = todaySentence.getId();

        List<Sentence> sentences = new ArrayList<>(
                sentenceRepository.findByLevelAndCategoryOrderById(
                        todaySentence.getLevel(),
                        todaySentence.getCategory()
                )
        );

        Sentence managedTodaySentence = sentences.stream()
                .filter(sentence ->
                        sentence.getId().equals(todaySentenceId)
                )
                .findFirst()
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "오늘의 문장을 학습 목록에서 찾을 수 없습니다."
                        )
                );

        sentences.removeIf(sentence ->
                sentence.getId().equals(todaySentenceId)
        );

        sentences.add(0, managedTodaySentence);

        return sentences.stream()
                .map(sentence -> {

                    boolean favorite =
                            userFavoriteRepository.existsByUserAndSentence(
                                    user,
                                    sentence
                            );

                    return LearningResponse.from(
                            sentence,
                            favorite
                    );
                })
                .toList();
    }

    @Transactional
    public LearningCompleteResponse completeLearning(
            Long userId
    ) {
        DailySentence dailySentence =
                dailySentenceService.completeTodayLearning(userId);

        return LearningCompleteResponse.from(
                dailySentence
        );
    }

    public LearningStatsResponse getStats(Long userId) {

        long completedDays =
                dailySentenceRepository.countCompleted(userId);

        List<LocalDate> completedDates =
                dailySentenceRepository.findCompletedDates(userId);

        long streak = 0;

        LocalDate today = LocalDate.now();

        // 이번 주 월요일
        LocalDate weekStart = today.with(
                TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY)
        );

// 이번 주 학습 완료 일수
        long weeklyCompletedDays = completedDates.stream()
                .filter(date -> !date.isBefore(weekStart)
                        && !date.isAfter(today))
                .distinct()
                .count();

        boolean completedToday =
                !completedDates.isEmpty()
                        && completedDates.get(0).equals(today);

        if (!completedDates.isEmpty()) {

            LocalDate current =
                    completedToday
                            ? today
                            : today.minusDays(1);

            for (LocalDate date : completedDates) {

                if (date.equals(current)) {
                    streak++;
                    current = current.minusDays(1);
                } else {
                    break;
                }
            }
        }

        String title;

        if (streak == 0) {
            title = "🌱 여행 준비를 시작해 볼까?";
        } else if (streak <= 3) {
            title = "🌸 여행 준비를 시작했어!";
        } else if (streak <= 7) {
            title = "🧳 여행 가방을 싸는 중!";
        } else if (streak <= 14) {
            title = "✈️ 일본으로 출발!";
        } else {
            title = "🗾 여행 마스터가 되어가고 있어!";
        }

        String subMessage;

        if (completedToday) {
            subMessage =
                    streak + "일 연속 여행 중!";
        } else if (streak > 0) {
            subMessage =
                    "오늘도 완료하면 "
                            + (streak + 1)
                            + "일 연속이야!";
        } else {
            subMessage =
                    "오늘의 문장부터 시작해 보자!";
        }

        return new LearningStatsResponse(
                completedDays,
                streak,
                weeklyCompletedDays,
                title,
                subMessage
        );
    }
}