package com.tabimate.backend.conversation.repository;

import com.tabimate.backend.conversation.entity.ConversationScenario;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConversationScenarioRepository
        extends JpaRepository<ConversationScenario, Long> {

    List<ConversationScenario> findByCategory(
            SituationCategory category
    );
}