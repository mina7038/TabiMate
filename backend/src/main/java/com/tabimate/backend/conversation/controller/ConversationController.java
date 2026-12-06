package com.tabimate.backend.conversation.controller;

import com.tabimate.backend.conversation.dto.ConversationDetailResponse;
import com.tabimate.backend.conversation.dto.ConversationScenarioResponse;
import com.tabimate.backend.conversation.service.ConversationService;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/conversation")
public class ConversationController {

    private final ConversationService conversationService;

    // 카테고리별 회화 목록 조회
    @GetMapping("/scenarios")
    public List<ConversationScenarioResponse> getScenarios(
            @RequestParam SituationCategory category
    ) {
        return conversationService.getScenarios(category);
    }

    // 회화 상세 조회
    @GetMapping("/scenarios/{id}")
    public ConversationDetailResponse getScenarioDetail(
            @PathVariable Long id
    ) {
        return conversationService.getScenarioDetail(id);
    }
}