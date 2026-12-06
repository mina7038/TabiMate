package com.tabimate.backend.conversation.dto;

import com.tabimate.backend.user.entity.enums.SituationCategory;
import lombok.*;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor
public class ConversationDetailResponse {

    private Long id;
    private SituationCategory category;
    private String title;
    private String description;
    private List<ConversationDialogueResponse> dialogues;
}