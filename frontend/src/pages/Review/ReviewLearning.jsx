import "./Review.css";

import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import LearningSession from "../Learning/components/LearningSession";
import reviewbackground from "./assets/reviewbackground.svg";
import Header from "./components/Header";
import BottomNav from "../Home/components/BottomNav/BottomNav";
import { getLearningStats } from "../../services/learningService";

function ReviewLearning() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await getLearningStats();
        setStats(response.data);
      } catch (error) {
        console.error("학습 통계 조회 실패:", error.response?.data || error);
      }
    };

    loadStats();
  }, []);
  const sentences = state?.sentences ?? [];

  const handleCompleteReview = () => {
    navigate("/review/complete", {
      state: {
        total: sentences.length,
        sentences: sentences,
      },
    });
  };

  if (sentences.length === 0) {
    return (
      <main className="home review-learning-page">
        <div className="app review-learning">
          <div className="review-learning-empty">
            <p>복습할 문장이 없어요.</p>

            <button type="button" onClick={() => navigate("/review")}>
              복습 화면으로 돌아가기
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="home review">
      <img src={reviewbackground} alt="" className="learning-background" />
      <div className="app learning">
        <Header streak={stats?.streak ?? 0} />

        <div className="review learning-card">
          <LearningSession
            sentences={sentences}
            mode="review"
            onComplete={handleCompleteReview}
          />
        </div>
      </div>
      <BottomNav />
    </main>
  );
}

export default ReviewLearning;
