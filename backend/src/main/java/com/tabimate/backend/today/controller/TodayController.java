package com.tabimate.backend.today.controller;

import com.tabimate.backend.today.dto.TodayResponse;
import com.tabimate.backend.today.service.TodayService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TodayController {

    private final TodayService todayService;

    public TodayController(TodayService todayService) {
        this.todayService = todayService;
    }

    @GetMapping("/api/today")
    public TodayResponse today() {
        return todayService.getTodayPhrase();
    }
}