package com.tabimate.backend.conversation.dto;

import lombok.*;

@Getter
@Builder
@AllArgsConstructor
public class ConversationDialogueResponse {

    private Long id;
    private Integer step;
    private String speaker;
    private String japanese;
    private String reading;
    private String romanization;
    private String korean;
}