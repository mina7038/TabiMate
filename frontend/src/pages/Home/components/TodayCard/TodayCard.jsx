import todaysvg2 from "../../../../assets/images/today2.svg";
import sakura3 from "../../../../assets/icons/sakura3.svg";
import completedmoko from "../../../../assets/images/Completedmoko.svg";
import sakuraleaf from "../../../../assets/images/sakuraleaf.svg";
import sakuramoko from "../../../../assets/images/sakuramoko.svg";
import simplemoko from "../../../../assets/images/simplemoko.svg";
import { Flower, SpeakerHigh } from "@phosphor-icons/react";

function TodayCard({
    today,
    onSpeak,
    onNext,
}) {
  return (
    <section className="today-card">
      <div className="today-cardin">
    
        <div className="card-top">
    
          <div className="title-badge">
    
            <div className="today-badge">
              <div className="moko-face">
                <img src={simplemoko} alt="모코" />
              </div>

              <span className="today-text">오늘의 문장</span>
            </div>
    
          </div>
    
        </div>

        <div className="japanese-area">
          <h1 className="japanese">{today.japanese}</h1>
          {/* <button className="sound-button" onClick={onSpeak}>
            <SpeakerHigh size={18} weight="fill" color="#FF7A9B"/>
          </button> */}
        </div>
    
        <h2 className="english">{today.romanization}</h2>
        <div className="middle-line"></div>
        <p className="meaning">{today.korean}</p>
    
        {today.completed && (
          <>
            <div className="complete-divider"></div>
            <div className="completed-message">
              <div className="completed-title">
                오늘도 수고했어요!
                <br />
                내일도 모코와 함께해요.
              </div>

              {/* <p>
                오늘도 정말 수고했어요.
                <br />
                복습으로 기억을 오래 남겨볼까요?
              </p> */}
            </div>
          </>
          )}

      
          <img
            src={sakura3}
            alt="벚꽃"
            className="card-flower"
          />
          <img
            src={sakuraleaf}
            alt="벚꽃잎"
            className="sakuraleaf"
          />
          <img
            src={sakuraleaf}
            alt="벚꽃잎"
            className="sakuraleaf2"
          />
          <img
            src={today.completed ? completedmoko : sakuramoko}
            alt="모코"
            className={
              today.completed
                ? "sakuramoko complete"
                : "sakuramoko"
            }
          />
      
          <button
              className="start-button"
              onClick={onNext}
          >
              {today.completed ? "복습하기" : "오늘 배우기"}
          </button>
      
          
          </div>
      </section>
  );
}

export default TodayCard;