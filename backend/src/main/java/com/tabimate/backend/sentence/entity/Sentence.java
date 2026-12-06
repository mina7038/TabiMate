package com.tabimate.backend.sentence.entity;

import com.tabimate.backend.common.entity.BaseEntity;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Sentence extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 일본어
    @Column(nullable = false)
    private String japanese;

    // 히라가나
    @Column(nullable = false)
    private String reading;

    // 로마자
    @Column(nullable = false)
    private String romanization;

    // 한국어
    @Column(nullable = false)
    private String korean;

    // 난이도
    @Enumerated(EnumType.STRING)
    private JapaneseLevel level;

    // 카테고리
    @Enumerated(EnumType.STRING)
    private SituationCategory category;

    // 예문 목록
    @Builder.Default
    @OneToMany(
            mappedBy = "sentence",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<ExampleSentence> examples = new ArrayList<>();

    public void addExample(ExampleSentence example) {
        examples.add(example);
        example.assignSentence(this);
    }
}