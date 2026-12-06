import "./Review.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CaretRight, HeartStraight, ArrowRight } from "@phosphor-icons/react";

import { getFavorites, toggleFavorite } from "../../services/favoriteService";
import { getLearningStats } from "../../services/learningService";

import BottomNav from "../Home/components/BottomNav/BottomNav";
import Header from "./components/Header";
import FavoriteCard from "./components/FavoriteCard";

import reviewmoko from "./assets/reviewmoko.svg";
import pupplebook from "./assets/pupplebook.svg";

function Review() {
  const [favorites, setFavorites] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSentenceId, setSelectedSentenceId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const loadReviewData = async () => {
      try {
        const [favoriteResult, statsResult] = await Promise.all([
          getFavorites(),
          getLearningStats(),
        ]);

        setFavorites(favoriteResult.data);
        setStats(statsResult.data);
      } catch (error) {
        console.error(
          "복습 화면 데이터 조회 실패:",
          error.response?.data || error
        );
      } finally {
        setLoading(false);
      }
    };

    loadReviewData();
  }, []);

  if (loading) {
    return <div className="review-loading">불러오는 중...</div>;
  }

  // 최근 저장한 문장 최대 4개
  const recentFavorites = [...favorites]
    .sort((a, b) => b.id - a.id)
    .slice(0, 4);

  // 실제 복습할 문장은 최대 7개
  const reviewCount = Math.min(favorites.length, 7);

  const handleStartReview = () => {
    const shuffled = [...favorites].sort(() => Math.random() - 0.5);

    navigate("/review/learning", {
      state: {
        sentences: shuffled.slice(0, reviewCount),
      },
    });
  };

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
      console.error("즐겨찾기 해제 실패:", error.response?.data || error);
    }
  };

  const handleCloseModal = () => {
    setSelectedSentenceId(null);
  };

  return (
    <main className="home review-page">
      <div className="app review">
        <Header streak={stats?.streak ?? 0} />

        <section className="review-header">
          <p className="dahyun">저장한 문장을</p>
          <p>다시 연습해 보자!</p>
        </section>
        <section className="review-sentence">
          <p>조금씩 꾸준히 하면</p>
          <p>일본어가 더 자연스러워질 거예요!</p>
          <div className="review-moko">
            <img src={reviewmoko}></img>
          </div>
        </section>

        {/* 즐겨찾기 요약 */}
        <section
          className="review-summary"
          onClick={() => navigate("/review/favorites")}
        >
          <div className="review-summary-left">
            <div className="review-summary-icon">
              <img src={pupplebook} alt="" />
            </div>

            <div className="review-summary-text">
              <span>저장한 문장</span>

              {favorites.length > 0 && (
                <p>오늘은 {reviewCount}문장을 복습해 볼까요?</p>
              )}
            </div>
          </div>

          <div className="review-summary-right">
            <strong>{favorites.length}개</strong>

            <CaretRight size={18} weight="bold" color="#8869DE" />
          </div>
        </section>

        {/* 최근 저장한 문장 */}
        <section className="review-favorite-card">
          <div className="review-list-header">
            <h2>최근 저장한 문장</h2>

            {favorites.length > 4 && (
              <button
                type="button"
                className="review-more-button"
                onClick={() => navigate("/review/favorites")}
                aria-label="전체 보기"
              >
                <span className="strong">전체</span>
                <CaretRight size={18} weight="bold" color="#8869DE" />
              </button>
            )}
          </div>

          {favorites.length === 0 ? (
            <div className="review-empty">아직 저장한 문장이 없어요.</div>
          ) : (
            <div className="review-list">
              {recentFavorites.map((sentence) => (
                <FavoriteCard
                  key={sentence.id}
                  sentence={sentence}
                  onRemoveFavorite={handleRemoveFavorite}
                />
              ))}
            </div>
          )}
        </section>

        {/* 복습 시작 */}

        {favorites.length > 0 && (
          <button
            type="button"
            className="review-start-button"
            onClick={handleStartReview}
          >
            <div className="review-start-text">
              <strong>오늘의 복습 시작하기</strong>
              <span>{reviewCount}개의 문장을 함께 연습해요!</span>
            </div>

            <span className="review-start-arrow">
              <ArrowRight size={22} weight="bold" />
            </span>
          </button>
        )}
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

export default Review;
