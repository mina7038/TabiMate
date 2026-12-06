import "./Learning.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getLearning,
  completeLearning,
  getLearningStats,
} from "../../services/learningService";
import { toggleFavorite } from "../../services/favoriteService";

import Header from "./components/Header";
import LearningSession from "./components/LearningSession";

import learningbackground from "./assets/learningbackground.svg";
import BottomNav from "../Home/components/BottomNav/BottomNav";

function Learning() {
  const [sentences, setSentences] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savedSentenceIds, setSavedSentenceIds] = useState([]);

  const navigate = useNavigate();

  // 학습 문장 조회
  useEffect(() => {
    const fetchLearning = async () => {
      try {
        const result = await getLearning();

        setSentences(result.data);

        const favoriteIds = result.data
          .filter((sentence) => sentence.favorite)
          .map((sentence) => sentence.id);

        setSavedSentenceIds(favoriteIds);
      } catch (error) {
        console.error(
          "학습 문장 불러오기 실패:",
          error.response?.data || error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLearning();
  }, []);

  // 연속 학습 조회
  useEffect(() => {
    const loadStats = async () => {
      try {
        const result = await getLearningStats();

        setStats(result.data);
      } catch (error) {
        console.error("학습 통계 조회 실패:", error.response?.data || error);
      }
    };

    loadStats();
  }, []);

  const toggleSave = async (sentenceId) => {
    if (!sentenceId) {
      return;
    }

    try {
      const result = await toggleFavorite(sentenceId);

      const favorite = result.data.favorite;

      setSavedSentenceIds((prev) => {
        if (favorite) {
          if (prev.includes(sentenceId)) {
            return prev;
          }

          return [...prev, sentenceId];
        }

        return prev.filter((id) => id !== sentenceId);
      });
    } catch (error) {
      console.error("즐겨찾기 변경 실패:", error.response?.data || error);
    }
  };

  // 오늘의 학습 완료
  const handleCompleteLearning = async () => {
    try {
      const response = await completeLearning();

      console.log("학습 완료 응답:", response);

      navigate("/learning/complete", {
        state: {
          total: sentences.length,

          completedDate:
            response.data?.date ?? new Date().toISOString().slice(0, 10),
        },
      });
    } catch (error) {
      console.error("학습 완료 처리 실패:", error.response?.data || error);

      alert("학습 완료 처리에 실패했어요.");
    }
  };

  if (loading) {
    return <div className="loading">불러오는 중...</div>;
  }

  if (sentences.length === 0) {
    return <div className="loading">학습할 문장이 없어요.</div>;
  }

  return (
    <main className="home">
      <img src={learningbackground} alt="" className="learning-background" />

      <div className="app learning">
        <Header streak={stats?.streak ?? 0} />

        <div className="learning-card">
          <LearningSession
            sentences={sentences}
            mode="learning"
            onComplete={handleCompleteLearning}
            savedSentenceIds={savedSentenceIds}
            toggleSave={toggleSave}
          />
        </div>
      </div>

      <BottomNav />
    </main>
  );
}

export default Learning;
