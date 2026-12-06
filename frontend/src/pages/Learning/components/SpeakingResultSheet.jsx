import {
  Microphone,
  ArrowClockwise,
  ArrowRight,
  X,
  CheckCircle,
} from "@phosphor-icons/react";

import React from "react";

import mokoPerfect from "../assets/practice.svg";
import mokoGood from "../assets/practice2.svg";
import mokoCheer from "../assets/practice3.svg";
import mokoStudy from "../assets/practice4.svg";
import speakingIcon from "../assets/speak.svg";
import answerIcon from "../assets/answer.svg";
import tipMoko from "../assets/tipmoko.svg";
import tipcard from "../assets/tipcard.svg";

function SpeakingResultSheet({
  isOpen,
  score,
  recognizedText,
  targetText,
  feedback,
  onClose,
  onRetry,
  onNext,
}) {
  if (!isOpen) return null;

    const getResultMessage = () => {
        if (score >= 95) return "정말 잘했어요!";
        if (score >= 80) return "좋아요!";
        if (score >= 60) return "조금만 더!";
        return "다시 한 번 해볼까요?";
        };

    const getResultImage = () => {
        if (score >= 95) return mokoPerfect;
        if (score >= 80) return mokoGood;
        if (score >= 60) return mokoCheer;
        return mokoStudy;
        };

  return (
    <>
      <div
        className="speaking-sheet-overlay"
        onClick={onClose}
      />

      <section
        className="speaking-result-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="말하기 결과"
      >
        <button
          type="button"
          className="sheet-close-button"
          onClick={onClose}
          aria-label="결과 닫기"
        >
          <X size={20} />
        </button>

        <div className="sheet-handle" />

        <div className="result-icon">
          <img
            src={getResultImage()}
            alt="모코"
            className="result-moko"
        />
        </div>

        <p className="result-message">
          {getResultMessage()}
        </p>

        <div className="score-area">
          <strong>{score}</strong>
          <span>점</span>
        </div>


        <div className="result-sentence-box">

            <div className="result-row">

                <img
                src={speakingIcon}
                alt="말한 문장"
                className="result-row-icon"
                />

                <div className="result-row-content">
                <span className="result-label">
                    말한 문장
                </span>

                <p className="recognized-text">
                    {recognizedText || "음성이 인식되지 않았어요."}
                </p>
                </div>

            </div>

            <div className="result-divider" />

            <div className="result-row">

                <img
                src={answerIcon}
                alt="정답 문장"
                className="result-row-icon"
                />

                <div className="result-row-content">
                <span className="target-label">
                    정답 문장
                </span>

                <p className="target-text">
                    {targetText}
                </p>
                </div>

            </div>

            </div>

        {feedback && (
  <div className="result-feedback-wrap">
    <img
      src={tipMoko}
      alt="발음 팁을 알려주는 모코"
      className="result-feedback-moko"
    />

    <div className="result-feedback-content">
    <img
      src={tipcard}
      alt=""
      className="result-feedback-bubble"
    />
    <div className="result-feedback-text">
        <span className="result-feedback-title">
            모코의 한마디
        </span>

        <p className="result-feedback">
    {feedback.split("\n").map((line, index) => (
        <React.Fragment key={index}>
        {line}
        {index < feedback.split("\n").length - 1 && <br />}
        </React.Fragment>
    ))}
    </p>
    </div>
      
    </div>
  </div>
)}

        <div className="result-actions">
          <button
            type="button"
            className="result-button retry"
            onClick={onRetry}
          >
            <ArrowClockwise size={20} weight="bold" color="#F29AB3" />
            다시 말하기
          </button>

          <button
            type="button"
            className="result-button next"
            onClick={onNext}
          >
            다음 문장
            <ArrowRight size={20} weight="bold" />
          </button>
        </div>

        <div className="sheet-microphone-decoration">
          <Microphone size={18} weight="fill" />
          모코가 발음을 확인했어요
        </div>
      </section>
    </>
  );
}

export default SpeakingResultSheet;