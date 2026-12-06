package com.tabimate.backend.sentence.entity;

import com.tabimate.backend.user.entity.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailySentence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 어떤 유저인지
    @ManyToOne(fetch = FetchType.LAZY)
    private User user;

    // 오늘의 문장
    @ManyToOne(fetch = FetchType.LAZY)
    private Sentence sentence;

    // 날짜
    private LocalDate date;

    private Integer cycle;

    private boolean completed;

    public void complete() {
        this.completed = true;
    }
}
