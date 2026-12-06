package com.tabimate.backend.favorite.controller;

import com.tabimate.backend.auth.security.UserPrincipal;
import com.tabimate.backend.common.response.ApiResponse;
import com.tabimate.backend.favorite.dto.FavoriteResponse;
import com.tabimate.backend.favorite.dto.FavoriteSentenceResponse;
import com.tabimate.backend.favorite.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService favoriteService;

    @PostMapping("/{sentenceId}")
    public ApiResponse<FavoriteResponse> toggleFavorite(
            @PathVariable Long sentenceId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        boolean favorite =
                favoriteService.toggleFavorite(
                        principal.getId(),
                        sentenceId
                );

        return ApiResponse.success(
                favorite
                        ? "즐겨찾기 추가 성공"
                        : "즐겨찾기 삭제 성공",
                new FavoriteResponse(favorite)
        );
    }

    @GetMapping
    public ApiResponse<List<FavoriteSentenceResponse>> getFavorites(
            @AuthenticationPrincipal UserPrincipal principal
    ) {

        List<FavoriteSentenceResponse> favorites =
                favoriteService.getFavorites(
                        principal.getId()
                );

        return ApiResponse.success(
                "즐겨찾기 조회 성공",
                favorites
        );
    }
}