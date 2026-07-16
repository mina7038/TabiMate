package com.tabimate.backend.today.repository;

import com.tabimate.backend.today.entity.TodayPhrase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TodayPhraseRepository extends JpaRepository<TodayPhrase, Long> {

    List<TodayPhrase> findAll();

}