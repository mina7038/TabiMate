package com.tabimate.backend.today.service;

import com.tabimate.backend.sentence.dto.ExampleResponse;
import com.tabimate.backend.sentence.entity.DailySentence;
import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.sentence.repository.SentenceRepository;
import com.tabimate.backend.sentence.service.DailySentenceService;
import com.tabimate.backend.today.dto.TodayResponse;
import com.tabimate.backend.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TodayService {

    private final DailySentenceService dailySentenceService;
    private final SentenceRepository sentenceRepository;

    @Transactional
    public TodayResponse getTodayPhrase(User user) {

        DailySentence today =
                dailySentenceService.getTodaySentence(user);

        Long sentenceId = today.getSentence().getId();

        Sentence sentence = sentenceRepository
                .findByIdWithExamples(sentenceId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "오늘의 문장을 찾을 수 없습니다."
                        )
                );

        return new TodayResponse(
                sentence.getId(),
                sentence.getCategory().name(),
                sentence.getLevel().name(),
                sentence.getJapanese(),
                sentence.getReading(),
                sentence.getRomanization(),
                sentence.getKorean(),
                sentence.getExamples()
                        .stream()
                        .map(ExampleResponse::from)
                        .toList(),
                false,
                today.isCompleted()
        );
    }
}