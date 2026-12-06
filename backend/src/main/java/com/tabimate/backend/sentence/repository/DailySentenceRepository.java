package com.tabimate.backend.sentence.repository;

import com.tabimate.backend.sentence.entity.DailySentence;
import com.tabimate.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface DailySentenceRepository
        extends JpaRepository<DailySentence, Long> {

    @Query("""
        select ds
        from DailySentence ds
        join fetch ds.sentence
        where ds.user = :user
          and ds.date = :date
    """)
    Optional<DailySentence> findByUserAndDate(
            User user,
            LocalDate date
    );

    @Query("""
        select max(ds.cycle)
        from DailySentence ds
        where ds.user = :user
    """)
    Integer findCurrentCycle(User user);

    @Query("""
        select ds.sentence.id
        from DailySentence ds
        where ds.user = :user
          and ds.cycle = :cycle
          and ds.completed = true
    """)
    List<Long> findLearnedSentenceIds(
            User user,
            Integer cycle
    );

    @Query("""
        select count(d)
        from DailySentence d
        where d.user.id = :userId
        and d.completed = true
    """)
    long countCompleted(Long userId);


    @Query("""
        select d.date
        from DailySentence d
        where d.user.id = :userId
        and d.completed = true
        order by d.date desc
    """)
    List<LocalDate> findCompletedDates(Long userId);

}
