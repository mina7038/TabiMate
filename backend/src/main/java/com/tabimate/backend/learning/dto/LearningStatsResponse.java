package com.tabimate.backend.learning.dto;

public record LearningStatsResponse(

        long completedDays,

        long streak,

        long weeklyCompletedDays,

        String message,

        String subMessage

) {
}