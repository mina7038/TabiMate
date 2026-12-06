package com.tabimate.backend.conversation.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConversationDialogue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 대화 순서
    @Column(nullable = false)
    private Integer step;

    // 대화하는 사람
    @Column(nullable = false)
    private String speaker;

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

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "scenario_id", nullable = false)
    private ConversationScenario scenario;

    public void assignScenario(ConversationScenario scenario) {
        this.scenario = scenario;
    }
}