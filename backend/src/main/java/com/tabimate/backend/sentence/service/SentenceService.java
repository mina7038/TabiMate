package com.tabimate.backend.sentence.service;

import com.tabimate.backend.sentence.dto.SentenceResponse;
import com.tabimate.backend.sentence.entity.DailySentence;
import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.sentence.repository.DailySentenceRepository;
import com.tabimate.backend.sentence.repository.SentenceRepository;
import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.entity.UserInterest;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import com.tabimate.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class SentenceService {

    private final SentenceRepository sentenceRepository;
    private final UserRepository userRepository;
    private final DailySentenceRepository dailySentenceRepository;
    private final DailySentenceService dailySentenceService;

    public SentenceResponse getTodaySentence(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));

        LocalDate today = LocalDate.now();

        Integer cycle = dailySentenceRepository.findCurrentCycle(user);

        if (cycle == null) {
            cycle = 1;
        }

        DailySentence dailySentence =
                dailySentenceRepository.findByUserAndDate(user, today)
                        .orElse(null);

        if (dailySentence != null) {
            return SentenceResponse.from(dailySentence.getSentence());
        }

        JapaneseLevel level = user.getLevel();

        List<SituationCategory> categories = user.getInterests()
                .stream()
                .map(UserInterest::getCategory)
                .toList();


        List<Sentence> sentences =
                sentenceRepository.findByLevelAndCategoryIn(level, categories);

        if (sentences.isEmpty()) {
            throw new RuntimeException("추천할 문장이 없습니다.");
        }

        List<Long> learnedIds =
                dailySentenceRepository.findLearnedSentenceIds(user, cycle);

        List<Sentence> candidates =
                sentences.stream()
                        .filter(sentence -> !learnedIds.contains(sentence.getId()))
                        .toList();

        if (candidates.isEmpty()) {

            cycle++;

            candidates = List.copyOf(sentences);
        }



        Sentence sentence = candidates.get(
                ThreadLocalRandom.current().nextInt(candidates.size())
        );

        DailySentence newDailySentence = DailySentence.builder()
                .user(user)
                .sentence(sentence)
                .date(today)
                .cycle(cycle)
                .completed(false)
                .build();

        dailySentenceRepository.save(newDailySentence);

        return SentenceResponse.from(sentence);
    }

    public void completeTodayLearning(Long userId) {
        dailySentenceService.completeTodayLearning(userId);
    }
}
