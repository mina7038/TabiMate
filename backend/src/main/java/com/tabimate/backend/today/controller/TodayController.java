package com.tabimate.backend.today.controller;

import com.tabimate.backend.auth.security.UserPrincipal;
import com.tabimate.backend.today.dto.TodayResponse;
import com.tabimate.backend.today.service.TodayService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class TodayController {

    private final TodayService todayService;

    @GetMapping("/api/today")
    public TodayResponse today(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return todayService.getTodayPhrase(principal.getUser());
    }
}