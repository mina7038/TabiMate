import "./LevelStep.css";
import bookmoko from "../../../../assets/images/bookmoko.svg";
import happymoko from "../../../../assets/images/happymoko.svg";
import studymoko from "../../../../assets/images/studymoko.svg";
import thumbmoko from "../../../../assets/images/thumbmoko.svg";
import { CaretRight, Check } from "@phosphor-icons/react";

const levels = [
  {
    value: "BEGINNER",
    emoji: happymoko,
    title: "완전 처음이에요",
    description: "히라가나도 아직 몰라요.",
  },
  {
    value: "BASIC",
    emoji: studymoko,
    title: "조금 알아요",
    description: "기본 인사는 할 수 있어요.",
  },
  {
    value: "INTERMEDIATE",
    emoji: thumbmoko,
    title: "회화 가능해요",
    description: "간단한 대화는 할 수 있어요.",
  },
];

function LevelStep({
  level,
  setLevel,
  onNext,
}) {

  return (

    <div className="level-step">
        <div className="level-moko">
            <img
                src={bookmoko}
                alt="책읽는 모코"
                className="bookmoko"
            />
            <div className="level-title">
                <h2>일본어를 <br></br>어느 정도 알고 있어?</h2>
                <p>모코가 <span>딱 맞는 학습</span>을 추천해 줄게!</p>
            </div>
        </div>
      

        <div className="level-list">
  {levels.map((item) => {
    const selected = level === item.value;

    return (
      <div
        key={item.value}
        className={selected ? "level-card active" : "level-card"}
        onClick={() => setLevel(item.value)}
      >
        {selected && (
          <div className="check-circle">
            <Check weight="bold" size={16} />
          </div>
        )}

        <div className="level-emoji">
          <img src={item.emoji} alt={item.title} />
        </div>

        <div className="level-info">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>

        <CaretRight
          size={28}
          weight="bold"
          className="arrow-icon"
        />
      </div>
    );
  })}
</div>

      <button
        className="levelnext-button"
        onClick={onNext}
      >
        다음
      </button>

    </div>

  );

}

export default LevelStep;