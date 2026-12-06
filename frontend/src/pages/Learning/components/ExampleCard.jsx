import {
  Notepad,
  SpeakerHigh,
  ArrowLeft,
  ArrowRight,
  Check,
  HeartStraight,
} from "@phosphor-icons/react";

import pink from "../assets/pink.svg";

function ExampleCard({ 
  examples,
  speakExample,
  prevSentence,
  nextSentence,
  currentIndex,
  isLastSentence,
  completeLearning,
  isSaved,
  toggleSave,
 }) {

  const isFirstSentence = currentIndex === 0;

  if (!examples || examples.length === 0) {
    return null;
  }
  


  return (
    <section className="example-section">
      <div className="example-header">
        <div className="example-title">
          <Notepad size={16} weight="regular" />
          <span>예문</span>
        </div>

        <div className="example-title-line" />
          <span className="example-flower">
            <img
              src={pink}
              alt="벚꽃"
            />
          </span>
      </div>

      <div className="example-list">
          {examples.map((example, index) => (
            <article
              key={example.id ?? index}
              className="example-item"
            >
              <div className="example-number">
                {index + 1}
              </div>

              <div className="example-text">
                <p className="example-japanese">
                  {example.japanese}
                </p>

                {example.romanization && (
                  <p className="example-romanization">
                    {example.romanization}
                  </p>
                )}

                <p className="example-korean">
                  {example.korean}
                </p>
              </div>

              <button
                type="button"
                className="example-listen-button"
                onClick={() =>
                  speakExample(example.japanese)
                }
                aria-label={`${index + 1}번 예문 발음 듣기`}
              >
                <SpeakerHigh
                  size={15}
                  weight="fill"
                />
              </button>
            </article>
          ))}
      </div>
              
      
      <div className="example-navigation">
        <button
          type="button"
          className="example-prev-button"
          onClick={prevSentence}
          disabled={isFirstSentence}
        >
          <ArrowLeft size={20} />
          <span>이전</span>
        </button>

        <button
          type="button"
          className={`example-next-button ${isLastSentence ? "complete" : ""}`}
          onClick={isLastSentence ? completeLearning : nextSentence}
        >
          <span>{isLastSentence ? "학습 완료" : "다음 문장"}</span>

          {isLastSentence ? (
            <Check size={21} weight="bold" />
          ) : (
            <ArrowRight size={21} weight="bold" />
          )}
        </button>

        <button
          type="button"
          className={`example-heart-button ${isSaved ? "active" : ""}`}
          onClick={toggleSave}
          aria-label={isSaved ? "복습 문장에서 제거" : "복습 문장에 저장"}
        >
          <HeartStraight
            size={28}
            weight={isSaved ? "fill" : "regular"}
          />
        </button>
      </div>

    </section>
  );
}

export default ExampleCard;