import { useLocation, useNavigate } from "react-router-dom";
import {
  House,
  ArrowCounterClockwise,
  CalendarBlank,
  Flower,
} from "@phosphor-icons/react";

import { useEffect, useState } from "react";
import { getLearningStats } from "../../../services/learningService";

import completebackground from "../assets/completebackground.svg";

import HeaderRight from "../../Home/components/Header/HeaderRight";

function LearningComplete() {
  const navigate = useNavigate();
  const location = useLocation();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const result = await getLearningStats();

        setStats(result.data);
      } catch (error) {
        console.error("학습 통계 조회 실패:", error);
      }
    };

    loadStats();
  }, []);

  const total = location.state?.total ?? 7;
  const completedDate = (
    location.state?.completedDate ?? new Date().toISOString().slice(0, 10)
  ).replace(/-/g, ".");

  return (
    <main className="home learning-complete-page">
      <div className="complete-background">
        <img
          src={completebackground}
          alt=""
          className="complete-background-image"
        />
      </div>
      <div className="app complete">
        <div className="complete-header">
          <HeaderRight bellSize={18} streak={stats?.streak ?? 0} />
        </div>

        <section className="complete-content">
          <div className="complete-title-area">
            <h1>
              오늘의 학습
              <strong> 완료!</strong>
            </h1>

            <p>
              오늘도 정말 수고했어!
              <br />
              내일 또 여행하자!
            </p>
          </div>

          <div className="complete-footer">
            <div className="complete-board">
              <div className="board-item pink">
                <Flower size={18} weight="fill" />
                <span>{total}문장</span>
              </div>

              <div className="board-divider" />

              <div className="board-item blue">
                <CalendarBlank size={18} weight="fill" />
                <span>{completedDate}</span>
              </div>
            </div>

            <div className="complete-actions">
              <button
                type="button"
                className="complete-home-button"
                onClick={() => navigate("/")}
              >
                <House size={22} weight="fill" />
                홈으로 가기
              </button>

              <button
                type="button"
                className="complete-replay-link"
                onClick={() => navigate("/learning")}
              >
                <ArrowCounterClockwise size={22} weight="bold" />
                오늘 문장 다시 보기
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LearningComplete;
