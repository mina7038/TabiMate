import "./Review.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MagnifyingGlass,
  X,
  CaretDown,
  HeartStraight,
  ArrowRight,
} from "@phosphor-icons/react";

import { getFavorites, toggleFavorite } from "../../services/favoriteService";
import { getLearningStats } from "../../services/learningService";

import FavoriteCard from "./components/FavoriteCard";
import Header from "./components/Header";
import BottomNav from "../Home/components/BottomNav/BottomNav";

import savemoko from "./assets/savemoko.svg";
import savebulloon from "./assets/savebulloon.svg";

import { categories } from "./components/categoryData";

function ReviewFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const [searchKeyword, setSearchKeyword] = useState("");

  const [sortType, setSortType] = useState("latest");
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    const loadFavoritesData = async () => {
      try {
        const [favoriteResult, statsResult] = await Promise.all([
          getFavorites(),
          getLearningStats(),
        ]);

        setFavorites(favoriteResult.data);
        setStats(statsResult.data);
      } catch (error) {
        console.error(
          "저장한 문장 화면 데이터 조회 실패:",
          error.response?.data || error
        );
      } finally {
        setLoading(false);
      }
    };

    loadFavoritesData();
  }, []);

  const filteredFavorites = favorites.filter((sentence) => {
    const matchesCategory =
      selectedCategory === "ALL" || sentence.category === selectedCategory;

    const keyword = searchKeyword.trim().toLowerCase();

    if (!keyword) {
      return matchesCategory;
    }

    const japanese = sentence.japanese?.toLowerCase() ?? "";

    const romanization = sentence.romanization?.toLowerCase() ?? "";

    const korean = sentence.korean?.toLowerCase() ?? "";

    const matchesSearch =
      japanese.includes(keyword) ||
      romanization.includes(keyword) ||
      korean.includes(keyword);

    return matchesCategory && matchesSearch;
  });

  const sortedFavorites = [...filteredFavorites].sort((a, b) => {
    if (sortType === "latest") {
      return b.id - a.id;
    }

    return a.id - b.id;
  });

  const handleStartReview = () => {
    if (sortedFavorites.length === 0) return;

    const shuffled = [...sortedFavorites].sort(() => Math.random() - 0.5);

    const reviewSentences = shuffled.slice(0, 7);

    navigate("/review/learning", {
      state: {
        sentences: reviewSentences,
      },
    });
  };

  const getCategoryCount = (categoryValue) => {
    if (categoryValue === "ALL") {
      return favorites.length;
    }

    return favorites.filter((sentence) => sentence.category === categoryValue)
      .length;
  };

  const selectedCategoryData = categories.find(
    (category) => category.value === selectedCategory
  );

  const [selectedSentenceId, setSelectedSentenceId] = useState(null);

  const handleRemoveFavorite = (sentenceId) => {
    setSelectedSentenceId(sentenceId);
  };

  const confirmRemoveFavorite = async () => {
    try {
      await toggleFavorite(selectedSentenceId);

      setFavorites((prev) =>
        prev.filter((item) => item.id !== selectedSentenceId)
      );

      setSelectedSentenceId(null);
    } catch (error) {
      console.error("즐겨찾기 해제 실패", error);
    }
  };

  const handleCloseModal = () => {
    setSelectedSentenceId(null);
  };

  if (loading) {
    return <div className="review-loading">불러오는 중...</div>;
  }

  return (
    <main className="home review-page">
      <div className="app review">
        <Header streak={stats?.streak ?? 0} title="저장한 문장" />

        <section className="review-sentence">
          <div className="save-bulloon">
            <img src={savebulloon} alt="" />
          </div>

          <div className="save-sentence">
            <p>찾고 싶은 문장,</p>
            <p>있나요?</p>
          </div>

          <div className="save-moko">
            <img src={savemoko} alt="저장한 문장을 찾는 모코" />
          </div>
        </section>

        <div className="review-search">
          <MagnifyingGlass size={20} className="review-search-icon" />

          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            placeholder="저장한 문장 검색"
          />

          {searchKeyword && (
            <button
              type="button"
              className="review-search-clear"
              onClick={() => setSearchKeyword("")}
              aria-label="검색어 지우기"
            >
              <X size={16} weight="bold" />
            </button>
          )}
        </div>

        <div className="review-category-list">
          {categories.map((category) => {
            const count = getCategoryCount(category.value);

            return (
              <button
                key={category.value}
                type="button"
                className={`category-button ${
                  selectedCategory === category.value ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category.value)}
              >
                <div className="category-content">
                  {category.icon && (
                    <img src={category.icon} alt="" className="category-icon" />
                  )}

                  <span>{category.label}</span>

                  {count > 0 && <span className="category-count">{count}</span>}
                </div>
              </button>
            );
          })}
        </div>

        <div className="review-list-header">
          <div className="review-list-title">
            {selectedCategoryData?.icon && (
              <img
                src={selectedCategoryData.icon}
                alt=""
                className="review-list-title-icon"
              />
            )}

            <h2>
              {selectedCategory === "ALL"
                ? "전체 문장"
                : `${selectedCategoryData?.label} 문장`}

              <span className="review-list-count">
                {filteredFavorites.length}개
              </span>
            </h2>
          </div>

          <div className="review-sort">
            <button
              type="button"
              className="review-sort-button"
              onClick={() => setIsSortOpen((prev) => !prev)}
            >
              <span>{sortType === "latest" ? "최신순" : "오래된순"}</span>

              <CaretDown
                size={14}
                weight="bold"
                className={isSortOpen ? "sort-arrow open" : "sort-arrow"}
              />
            </button>

            {isSortOpen && (
              <div className="review-sort-menu">
                <button
                  type="button"
                  className={sortType === "latest" ? "active" : ""}
                  onClick={() => {
                    setSortType("latest");
                    setIsSortOpen(false);
                  }}
                >
                  최신순
                </button>

                <button
                  type="button"
                  className={sortType === "oldest" ? "active" : ""}
                  onClick={() => {
                    setSortType("oldest");
                    setIsSortOpen(false);
                  }}
                >
                  오래된순
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 저장한 문장 복습 시작 */}
        {sortedFavorites.length > 0 && (
          <button
            type="button"
            className="review-favorites-start"
            onClick={handleStartReview}
          >
            <div className="review-favorites-start-text">
              <strong>저장한 문장 복습하기</strong>
              <span>
                {Math.min(sortedFavorites.length, 7)}개의 문장을 다시 연습해
                봐요!
              </span>
            </div>

            <div className="review-favorites-start-arrow">
              <ArrowRight size={22} weight="bold" />
            </div>
          </button>
        )}

        <div className="review-scroll-area">
          {filteredFavorites.length === 0 ? (
            <div className="review-empty">
              {searchKeyword
                ? "검색 결과가 없어요."
                : favorites.length === 0
                ? "아직 저장한 문장이 없어요."
                : "이 카테고리에 저장한 문장이 없어요."}
            </div>
          ) : (
            <div className="review-list">
              {sortedFavorites.map((sentence) => (
                <FavoriteCard
                  key={sentence.id}
                  sentence={sentence}
                  onRemoveFavorite={handleRemoveFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedSentenceId && (
        <div className="favorite-modal-overlay">
          <div className="favorite-modal">
            <div className="favorite-modal-icon">
              <HeartStraight size={24} weight="fill" />
            </div>

            <h3>저장을 해제할까요?</h3>

            <p>언제든 다시 저장할 수 있어요.</p>

            <div className="favorite-modal-buttons">
              <button
                type="button"
                className="favorite-cancel-button"
                onClick={handleCloseModal}
              >
                취소
              </button>

              <button
                type="button"
                className="favorite-remove-button"
                onClick={confirmRemoveFavorite}
              >
                해제
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </main>
  );
}

export default ReviewFavorites;
