package com.tabimate.backend.conversation.dto;

import com.tabimate.backend.user.entity.enums.SituationCategory;
import lombok.*;

@Getter
@Builder
@AllArgsConstructor
public class ConversationScenarioResponse {

    private Long id;
    private SituationCategory category;
    private String title;
    private String description;
}