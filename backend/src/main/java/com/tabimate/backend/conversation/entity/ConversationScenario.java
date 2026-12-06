package com.tabimate.backend.conversation.entity;

import com.tabimate.backend.common.entity.BaseEntity;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConversationScenario extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 회화 카테고리
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SituationCategory category;

    // 회화 제목
    @Column(nullable = false)
    private String title;

    // 회화 설명
    @Column(nullable = false)
    private String description;

    // 회화 문장 목록
    @Builder.Default
    @OneToMany(
            mappedBy = "scenario",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @OrderBy("step ASC")
    private List<ConversationDialogue> dialogues = new ArrayList<>();

    public void addDialogue(ConversationDialogue dialogue) {
        dialogues.add(dialogue);
        dialogue.assignScenario(this);
    }
}