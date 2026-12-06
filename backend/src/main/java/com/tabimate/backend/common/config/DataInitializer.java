package com.tabimate.backend.common.config;

import com.tabimate.backend.sentence.entity.ExampleSentence;
import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.sentence.repository.SentenceRepository;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer {

    private final SentenceRepository sentenceRepository;

    @PostConstruct
    public void init() {

        if (sentenceRepository.count() > 0) {
            return;
        }

        saveSentence(
                "おはようございます",
                "おはようございます",
                "Ohayou gozaimasu",
                "좋은 아침입니다.",
                JapaneseLevel.BEGINNER,
                SituationCategory.DAILY,
                createExample(
                        "おはようございます。今日も頑張りましょう。",
                        "Ohayou gozaimasu. Kyou mo ganbarimashou.",
                        "좋은 아침입니다. 오늘도 힘내요."
                ),
                createExample(
                        "先生、おはようございます。",
                        "Sensei, ohayou gozaimasu.",
                        "선생님, 좋은 아침입니다."
                )
        );

        saveSentence(
                "こんにちは",
                "こんにちは",
                "Konnichiwa",
                "안녕하세요.",
                JapaneseLevel.BEGINNER,
                SituationCategory.DAILY,
                createExample(
                        "こんにちは。今日は暑いですね。",
                        "Konnichiwa. Kyou wa atsui desu ne.",
                        "안녕하세요. 오늘은 덥네요."
                ),
                createExample(
                        "こんにちは。お元気ですか。",
                        "Konnichiwa. Ogenki desu ka?",
                        "안녕하세요. 잘 지내세요?"
                )
        );

        saveSentence(
                "こんばんは",
                "こんばんは",
                "Konbanwa",
                "안녕하세요. (저녁 인사)",
                JapaneseLevel.BEGINNER,
                SituationCategory.DAILY,
                createExample(
                        "こんばんは。今日もお疲れ様でした。",
                        "Konbanwa. Kyou mo otsukaresama deshita.",
                        "안녕하세요. 오늘도 수고하셨습니다."
                ),
                createExample(
                        "こんばんは。いい夜ですね。",
                        "Konbanwa. Ii yoru desu ne.",
                        "안녕하세요. 좋은 밤이네요."
                )
        );

        saveSentence(
                "ありがとうございます",
                "ありがとうございます",
                "Arigatou gozaimasu",
                "감사합니다.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "ありがとうございます。また来ます。",
                        "Arigatou gozaimasu. Mata kimasu.",
                        "감사합니다. 또 올게요."
                ),
                createExample(
                        "本当にありがとうございます。",
                        "Hontou ni arigatou gozaimasu.",
                        "정말 감사합니다."
                )
        );

        saveSentence(
                "すみません",
                "すみません",
                "Sumimasen",
                "죄송합니다 / 실례합니다.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "すみません。駅はどこですか。",
                        "Sumimasen. Eki wa doko desu ka?",
                        "실례합니다. 역은 어디인가요?"
                ),
                createExample(
                        "すみません。少し遅れます。",
                        "Sumimasen. Sukoshi okuremasu.",
                        "죄송합니다. 조금 늦겠습니다."
                )
        );

        saveSentence(
                "お願いします",
                "おねがいします",
                "Onegaishimasu",
                "부탁합니다.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "よろしくお願いします。",
                        "Yoroshiku onegaishimasu.",
                        "잘 부탁드립니다."
                ),
                createExample(
                        "これをお願いします。",
                        "Kore wo onegaishimasu.",
                        "이것으로 부탁합니다."
                )
        );

        saveSentence(
                "大丈夫です",
                "だいじょうぶです",
                "Daijoubu desu",
                "괜찮습니다.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "私は大丈夫です。",
                        "Watashi wa daijoubu desu.",
                        "저는 괜찮아요."
                ),
                createExample(
                        "心配しなくても大丈夫です。",
                        "Shinpai shinakute mo daijoubu desu.",
                        "걱정하지 않아도 괜찮습니다."
                )
        );

        saveSentence(
                "はい",
                "はい",
                "Hai",
                "네.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "はい、分かりました。",
                        "Hai, wakarimashita.",
                        "네, 알겠습니다."
                ),
                createExample(
                        "はい、お願いします。",
                        "Hai, onegaishimasu.",
                        "네, 부탁합니다."
                )
        );

        saveSentence(
                "いいえ",
                "いいえ",
                "Iie",
                "아니요.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "いいえ、大丈夫です。",
                        "Iie, daijoubu desu.",
                        "아니요, 괜찮습니다."
                ),
                createExample(
                        "いいえ、違います。",
                        "Iie, chigaimasu.",
                        "아니요, 아닙니다."
                )
        );

        saveSentence(
                "さようなら",
                "さようなら",
                "Sayounara",
                "안녕히 가세요 / 안녕히 계세요.",
                JapaneseLevel.BASIC,
                SituationCategory.DAILY,
                createExample(
                        "さようなら。また会いましょう。",
                        "Sayounara. Mata aimashou.",
                        "안녕히 가세요. 또 만나요."
                ),
                createExample(
                        "先生、さようなら。",
                        "Sensei, sayounara.",
                        "선생님, 안녕히 계세요."
                )
        );
    }

    private void saveSentence(
            String japanese,
            String reading,
            String romanization,
            String korean,
            JapaneseLevel level,
            SituationCategory category,
            ExampleSentence... examples
    ) {
        Sentence sentence = Sentence.builder()
                .japanese(japanese)
                .reading(reading)
                .romanization(romanization)
                .korean(korean)
                .level(level)
                .category(category)
                .build();

        for (ExampleSentence example : examples) {
            sentence.addExample(example);
        }

        sentenceRepository.save(sentence);
    }

    private ExampleSentence createExample(
            String japanese,
            String romanization,
            String korean
    ) {
        return ExampleSentence.builder()
                .japanese(japanese)
                .romanization(romanization)
                .korean(korean)
                .build();
    }
}