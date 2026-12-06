import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowCounterClockwise,
  CalendarBlank,
  Flower,
  ArrowLeft,
} from "@phosphor-icons/react";

import reviewcompleteback from "./assets/reviewcompleteback.svg";

import HeaderRight from "../Home/components/Header/HeaderRight";

function ReviewComplete() {
  const navigate = useNavigate();
  const location = useLocation();

  const total = location.state?.total ?? 0;

  const sentences = location.state?.sentences ?? [];
  console.log("복습 완료 화면 문장:", sentences);

  const completedDate = (
    location.state?.completedDate ?? new Date().toLocaleDateString("sv-SE")
  ).replace(/-/g, ".");

  return (
    <main className="home learning-complete-page review-complete-page">
      <div className="complete-background">
        <img
          src={reviewcompleteback}
          alt=""
          className="complete-background-image"
        />
      </div>

      <div className="app complete">
        <div className="complete-header">
          <HeaderRight bellSize={18} />
        </div>

        <section className="complete-content">
          <div className="complete-title-area">
            <h1>
              오늘의 복습
              <strong> 완료!</strong>
            </h1>

            <p>
              잊지 않고 다시 연습했어요!
              <br />
              내일도 모코랑 함께해요! ♡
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
                onClick={() => navigate("/review")}
              >
                <ArrowLeft size={22} weight="bold" />
                복습 화면으로 돌아가기
              </button>

              <button
                type="button"
                className="complete-replay-link"
                onClick={() => {
                  if (sentences.length === 0) {
                    navigate("/review");
                    return;
                  }

                  navigate("/review/learning", {
                    state: { sentences },
                  });
                }}
              >
                <ArrowCounterClockwise size={22} weight="bold" />한 번 더
                복습하기
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ReviewComplete;
