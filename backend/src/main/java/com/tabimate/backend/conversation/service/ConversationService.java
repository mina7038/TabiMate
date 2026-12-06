package com.tabimate.backend.conversation.service;

import com.tabimate.backend.conversation.dto.*;
import com.tabimate.backend.conversation.entity.ConversationScenario;
import com.tabimate.backend.conversation.repository.ConversationScenarioRepository;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ConversationService {

    private final ConversationScenarioRepository scenarioRepository;

    // 카테고리별 회화 목록 조회
    public List<ConversationScenarioResponse> getScenarios(
            SituationCategory category
    ) {
        return scenarioRepository.findByCategory(category)
                .stream()
                .map(scenario -> ConversationScenarioResponse.builder()
                        .id(scenario.getId())
                        .category(scenario.getCategory())
                        .title(scenario.getTitle())
                        .description(scenario.getDescription())
                        .build())
                .toList();
    }

    // 회화 상세 조회
    public ConversationDetailResponse getScenarioDetail(Long id) {

        ConversationScenario scenario = scenarioRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("존재하지 않는 회화입니다."));

        List<ConversationDialogueResponse> dialogues =
                scenario.getDialogues()
                        .stream()
                        .map(dialogue -> ConversationDialogueResponse.builder()
                                .id(dialogue.getId())
                                .step(dialogue.getStep())
                                .speaker(dialogue.getSpeaker())
                                .japanese(dialogue.getJapanese())
                                .reading(dialogue.getReading())
                                .romanization(dialogue.getRomanization())
                                .korean(dialogue.getKorean())
                                .build())
                        .toList();

        return ConversationDetailResponse.builder()
                .id(scenario.getId())
                .category(scenario.getCategory())
                .title(scenario.getTitle())
                .description(scenario.getDescription())
                .dialogues(dialogues)
                .build();
    }
}