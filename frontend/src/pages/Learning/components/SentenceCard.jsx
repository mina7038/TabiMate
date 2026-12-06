import { SpeakerHigh, Microphone } from "@phosphor-icons/react";
import ProgressBar from "./ProgressBar";

function SentenceCard({
  sentence,
  current,
  total,
  speakSentence,
  startPractice,
  isSpeaking,
  isPracticing,
  mode,
}) {
  return (
    <div className="learning-sentence">
      <ProgressBar current={current} total={total} mode={mode} />

      <h2>{sentence.japanese}</h2>

      <p className="romanization">{sentence.romanization}</p>

      <h4>{sentence.korean}</h4>

      <div className="sentence-actions">
        <button
          type="button"
          className={`sentence-action-button listen ${
            isSpeaking ? "active" : ""
          }`}
          onClick={speakSentence}
        >
          <SpeakerHigh size={25} weight="fill" />

          <div className="action-text">
            <strong>{isSpeaking ? "재생 중..." : "듣기"}</strong>

            <span>원어민 음성</span>
          </div>
        </button>

        <button
          type="button"
          className={`sentence-action-button speak ${
            isPracticing ? "active" : ""
          }`}
          onClick={startPractice}
        >
          <Microphone size={25} weight="fill" />

          <div className="action-text">
            <strong>{isPracticing ? "듣는 중..." : "말하기"}</strong>

            <span>{isPracticing ? "말해보세요" : "발음 연습"}</span>
          </div>
        </button>
      </div>
    </div>
  );
}

export default SentenceCard;
