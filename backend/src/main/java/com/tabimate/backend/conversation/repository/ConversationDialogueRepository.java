package com.tabimate.backend.conversation.repository;

import com.tabimate.backend.conversation.entity.ConversationDialogue;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConversationDialogueRepository
        extends JpaRepository<ConversationDialogue, Long> {
}