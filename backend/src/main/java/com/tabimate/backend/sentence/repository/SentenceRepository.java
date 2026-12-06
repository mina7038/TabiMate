package com.tabimate.backend.sentence.repository;

import com.tabimate.backend.sentence.entity.Sentence;
import com.tabimate.backend.user.entity.enums.JapaneseLevel;
import com.tabimate.backend.user.entity.enums.SituationCategory;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SentenceRepository extends JpaRepository<Sentence, Long> {
    @EntityGraph(attributePaths = "examples")
    List<Sentence> findByLevelAndCategoryIn(
            JapaneseLevel level,
            List<SituationCategory> categories
    );
    @EntityGraph(attributePaths = "examples")
    List<Sentence> findByLevelAndCategoryOrderById(
            JapaneseLevel level,
            SituationCategory category
    );

    @EntityGraph(attributePaths = "examples")
    @Query("select s from Sentence s where s.id = :id")
    Optional<Sentence> findByIdWithExamples(@Param("id") Long id);

}