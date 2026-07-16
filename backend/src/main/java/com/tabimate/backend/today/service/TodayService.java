package com.tabimate.backend.today.service;

import com.tabimate.backend.today.entity.TodayPhrase;
import com.tabimate.backend.today.repository.TodayPhraseRepository;
import com.tabimate.backend.today.dto.TodayResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class TodayService {

    private final TodayPhraseRepository repository;

    public TodayService(TodayPhraseRepository repository) {
        this.repository = repository;
    }

    public TodayResponse getTodayPhrase() {

        List<TodayPhrase> phrases = repository.findAll();

        Random random = new Random();

        TodayPhrase phrase =
                phrases.get(random.nextInt(phrases.size()));

        return new TodayResponse(
                phrase.getId(),
                phrase.getCategory(),
                phrase.getLevel(),
                phrase.getJapanese(),
                phrase.getReading(),
                phrase.getRomanization(),
                phrase.getKorean(),
                phrase.getExampleJapanese(),
                phrase.getExampleKorean(),
                phrase.isFavorite()
        );
    }
}